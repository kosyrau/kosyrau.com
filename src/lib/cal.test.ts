// Run: pnpm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { createStore } from './db.ts';
import { hear } from './chat.ts';
import { booked, signed, bookingLink } from './cal.ts';

const booking = (event: string, email: string, metadata: Record<string, string> = {}, uid = 'u1') => ({
  triggerEvent: event,
  payload: {
    title: '30 min call', startTime: '2026-12-10T09:00:00Z', uid, metadata,
    organizer: { timeZone: 'Asia/Tbilisi' }, attendees: [{ name: 'Ann', email }], responses: { notes: { value: 'About invoices' } },
  },
});

test('cal.com webhook: only a body signed with the secret passes', () => {
  const raw = JSON.stringify(booking('BOOKING_CREATED', 'a@x.co'));
  const sig = createHmac('sha256', 's3cret').update(raw).digest('hex');
  assert.equal(signed(raw, sig, 's3cret'), true);
  assert.equal(signed(raw, sig, 'other'), false);
  assert.equal(signed(`${raw} `, sig, 's3cret'), false);
  assert.equal(signed(raw, null, 's3cret'), false);
});

test('cal.com bookings land in the CRM: the chat dialog they came from, the guest’s deal, or a new one; the call is a task', () => {
  const store = createStore(':memory:');
  // booked in the chat: the dialog's deal gets the guest's contact, the booking in its feed and the call as a task
  const chat = hear(store, { text: 'I want a call', lang: 'en', page: '/' });
  const r = booked(store, booking('BOOKING_CREATED', 'Ann@X.co', { chat: chat.token }))!;
  assert.deepEqual([r.id, r.fresh], [chat.id, false]);
  assert.equal(store.lead(chat.id)!.email, 'ann@x.co');
  assert.equal(store.events(chat.id)[0].text, 'Call booked · 30 min call\n10 Dec 2026, 13:00 (Asia/Tbilisi)\nAnn, Ann@X.co\nAbout invoices\nCal.com booking u1');
  const calls = () => store.tasks(chat.id).map((t) => [t.text, t.due, t.time, t.kind]);
  assert.deepEqual(calls(), [['Call (Cal.com): 30 min call · Ann', '2026-12-10', '13:00', 'call']]);

  // Cal.com resends a delivery it got no answer to: nothing twice
  assert.equal(booked(store, booking('BOOKING_CREATED', 'Ann@X.co', { chat: chat.token })), null);
  assert.equal(store.tasks(chat.id).length, 1);

  // the same guest moves the call from the Cal.com page (a new booking in place of the old): their deal, the task moves with it
  const moved = booking('BOOKING_RESCHEDULED', 'ann@x.co', {}, 'u2');
  Object.assign(moved.payload, { startTime: '2026-12-11T06:30:00Z', rescheduleUid: 'u1' });
  assert.deepEqual(booked(store, moved), { id: chat.id, fresh: false, what: 'Call rescheduled' });
  assert.deepEqual(calls(), [['Call (Cal.com): 30 min call · Ann', '2026-12-11', '10:30', 'call']]);

  // a second call in the same deal; cancelling the first leaves it open, with the reason in the feed
  const second = booking('BOOKING_CREATED', 'ann@x.co', {}, 'u3');
  second.payload.title = 'Follow-up';
  booked(store, second);
  const off = booking('BOOKING_CANCELLED', 'ann@x.co', {}, 'u2');
  Object.assign(off.payload, { cancellationReason: 'Found someone else' });
  booked(store, off);
  assert.deepEqual(calls(), [['Call (Cal.com): Follow-up · Ann', '2026-12-10', '13:00', 'call']]);
  assert.match(store.events(chat.id).find((e) => e.kind === 'auto')!.text, /^Call cancelled · .*\nReason: Found someone else\n/s);

  // a stranger books on the Cal.com page: a new deal from Cal.com
  const s = booked(store, booking('BOOKING_CREATED', 'bob@x.co', { chat: 'forged.token' }, 'u4'))!;
  assert.equal(s.fresh, true);
  assert.deepEqual([store.lead(s.id)!.source, store.lead(s.id)!.name], ['cal', 'Ann']);

  // a booking link sent from the CRM: the call lands in that deal, whatever email the guest types, and the deal keeps its text
  const deal = store.addLead({ name: 'Cat', email: 'cat@x.co', message: 'Needs a CRM', source: 'form' });
  const url = new URL(bookingLink(store, 'me/30min', store.lead(deal)!));
  assert.deepEqual([url.origin + url.pathname, url.searchParams.get('name'), url.searchParams.get('email')], ['https://cal.com/me/30min', 'Cat', 'cat@x.co']);
  const viaLink = booked(store, booking('BOOKING_CREATED', 'other@x.co', { deal: url.searchParams.get('metadata[deal]')! }, 'u5'))!;
  assert.deepEqual([viaLink.id, store.lead(deal)!.message, store.tasks(deal).length], [deal, 'Needs a CRM', 1]);
  assert.equal(bookingLink(store, '', store.lead(deal)!), ''); // booking off: no link

  // a ping or another trigger changes nothing
  assert.equal(booked(store, { triggerEvent: 'PING', payload: {} }), null);
  assert.equal(booked(store, {}), null);
});
