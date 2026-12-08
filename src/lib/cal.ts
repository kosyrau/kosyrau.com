// Cal.com webhook → the CRM. A booking made in the chat carries the dialog's token (metadata "chat") and lands in that
// dialog's deal; any other goes to the guest's own deal (by email), or opens a new one. Each booked call is an open task
// of the deal at its time; a reschedule moves it, a cancellation closes it. Everything is logged in the deal's feed.
// Cal.com resends a delivery it got no answer to: each event of a booking counts once.
import { createHmac } from 'node:crypto';
import { same } from './auth.ts';
import { chatDeal, dealOfToken, dealToken } from './chat.ts';
import type { Lead, Store } from './db';

/** A client's own booking link, sent from the CRM: their name and email filled in, the booking back in this deal. */
export const bookingLink = (store: Store, calLink: string, l: Pick<Lead, 'id' | 'name' | 'email'>) => {
  if (!calLink) return '';
  const q = new URLSearchParams({ name: l.name, ...(l.email && !l.email.endsWith('.invalid') ? { email: l.email } : {}), 'metadata[deal]': dealToken(store, l.id) });
  return `https://cal.com/${calLink}?${q}`;
};

/** Cal.com signs the raw body with the webhook's secret: HMAC-SHA256, hex. */
export const signed = (raw: string, signature: string | null, secret: string) => !!signature && same(signature, createHmac('sha256', secret).update(raw).digest('hex'));

const text = (v: unknown, max = 200) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');

/** A moment in the organizer's time zone: the task's date and time, and a line for the feed. */
function local(iso: unknown, tz: string) {
  const d = new Date(text(iso));
  if (Number.isNaN(+d)) return null;
  let zone = tz;
  try {
    new Intl.DateTimeFormat('en', { timeZone: tz }); // throws on an unknown zone
  } catch {
    zone = 'UTC';
  }
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}`, line: `${d.toLocaleString('en-GB', { timeZone: zone, dateStyle: 'medium', timeStyle: 'short' })} (${zone})` };
}

const TASK = 'Call (Cal.com)';
const EVENTS = { BOOKING_CREATED: 'Call booked', BOOKING_RESCHEDULED: 'Call rescheduled', BOOKING_CANCELLED: 'Call cancelled' } as const;

/** What a webhook call means for the CRM: the deal it went to, or null for a call that is not about a booking or was already handled. */
export function booked(store: Store, body: Record<string, unknown>): { id: number; fresh: boolean; what: string } | null {
  const p = (body.payload && typeof body.payload === 'object' ? body.payload : {}) as Record<string, any>;
  const event = text(body.triggerEvent, 40) as keyof typeof EVENTS;
  const what = EVENTS[event];
  if (!what) return null;
  const uid = text(p.uid, 100);
  const seen = `cal:${event}:${uid}`;
  if (uid && store.kv(seen)) return null;
  const guest = (Array.isArray(p.attendees) ? p.attendees[0] : null) ?? {};
  const name = text(guest.name, 120) || 'Cal.com guest';
  const email = text(guest.email, 200);
  const title = text(p.title);
  const notes = text(p.responses?.notes?.value ?? p.description, 2000);
  const at = local(p.startTime, text(p.organizer?.timeZone, 60) || 'UTC');
  const reason = event === 'BOOKING_CANCELLED' ? text(p.cancellationReason, 500) : '';

  // the dialog the booking was made in, or the deal whose booking link was sent from the CRM;
  // else the guest's own deal (an open one first); else a new deal
  const chat = chatDeal(store, p.metadata?.chat);
  // a dialog's deal has no contact yet: the guest's name and email become it (as the chat's request form does)
  if (chat && email) store.identify(chat, { name, email, message: notes || `${what} · ${title}` });
  let id = chat ?? dealOfToken(store, p.metadata?.deal) ?? (email ? store.dealOf('email', email) : undefined);
  const fresh = !id;
  id ??= store.addLead({ name, email, message: notes || `${what} · ${title}`, source: 'cal' });

  store.say(id, 'auto', [`${what} · ${title}`, at?.line, `${name}${email ? `, ${email}` : ''}`, notes, reason && `Reason: ${reason}`, uid && `Cal.com booking ${uid}`].filter(Boolean).join('\n'));
  // the call as a task, kept by its booking: a reschedule (a new booking; rescheduleUid is the old one) closes the old
  // booking's task and opens one at the new time, a cancellation closes it; the deal's other calls stay
  const task = (booking: string) => `cal:task:${booking}`;
  const old = event === 'BOOKING_CANCELLED' ? uid : event === 'BOOKING_RESCHEDULED' ? text(p.rescheduleUid, 100) : '';
  const open = old && store.kv(task(old));
  if (open) store.doneTask(+open, event === 'BOOKING_CANCELLED' ? 'cancelled' : 'rescheduled');
  if (event !== 'BOOKING_CANCELLED' && at) {
    const t = store.addTask(id, `${TASK}: ${title} · ${name}`, at.date, 'call', at.time);
    if (uid) store.setKv(task(uid), String(t));
  }
  if (uid) store.setKv(seen, '1');
  return { id, fresh, what };
}
