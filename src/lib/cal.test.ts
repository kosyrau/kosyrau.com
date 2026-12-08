// Run: pnpm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { createStore } from './db.ts';
import { hear } from './chat.ts';
import { booked, signed, bookingLink } from './cal.ts';

const booking = (event: string, email: string, metadata: Record<string, string> = {}) => ({
  triggerEvent: event,
  payload: {
    title: '30 min call', startTime: '2026-12-10T09:00:00Z', uid: 'u1', metadata,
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

  // the same guest moves the call from the Cal.com page: their deal, the task moves with it
  const moved = booking('BOOKING_RESCHEDULED', 'ann@x.co');
  moved.payload.startTime = '2026-12-11T06:30:00Z';
  assert.deepEqual(booked(store, moved), { id: chat.id, fresh: false, what: 'Call rescheduled' });
  assert.deepEqual(calls(), [['Call (Cal.com): 30 min call · Ann', '2026-12-11', '10:30', 'call']]);

  // and cancels it: no open call left, the reason in the feed
  const off = booking('BOOKING_CANCELLED', 'ann@x.co');
  Object.assign(off.payload, { cancellationReason: 'Found someone else' });
  booked(store, off);
  assert.deepEqual(calls(), []);
  assert.match(store.events(chat.id).find((e) => e.kind === 'auto')!.text, /^Call cancelled · .*\nReason: Found someone else\n/s);

  // a stranger books on the Cal.com page: a new deal from Cal.com
  const s = booked(store, booking('BOOKING_CREATED', 'bob@x.co', { chat: 'forged.token' }))!;
  assert.equal(s.fresh, true);
  assert.deepEqual([store.lead(s.id)!.source, store.lead(s.id)!.name], ['cal', 'Ann']);

  // a booking link sent from the CRM: the call lands in that deal, whatever email the guest types, and the deal keeps its text
  const deal = store.addLead({ name: 'Cat', email: 'cat@x.co', message: 'Needs a CRM', source: 'form' });
  const url = new URL(bookingLink(store, 'me/30min', store.lead(deal)!));
  assert.deepEqual([url.origin + url.pathname, url.searchParams.get('name'), url.searchParams.get('email')], ['https://cal.com/me/30min', 'Cat', 'cat@x.co']);
  const viaLink = booked(store, booking('BOOKING_CREATED', 'other@x.co', { deal: url.searchParams.get('metadata[deal]')! }))!;
  assert.deepEqual([viaLink.id, store.lead(deal)!.message, store.tasks(deal).length], [deal, 'Needs a CRM', 1]);
  assert.equal(bookingLink(store, '', store.lead(deal)!), ''); // booking off: no link

  // a ping or another trigger changes nothing
  assert.equal(booked(store, { triggerEvent: 'PING', payload: {} }), null);
  assert.equal(booked(store, {}), null);
});
