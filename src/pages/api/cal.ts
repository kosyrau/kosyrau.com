// POST /api/cal — the Cal.com webhook (bookings, reschedules, cancellations) → the CRM. Signed with CAL_WEBHOOK_SECRET.
import type { APIRoute } from 'astro';
import { CAL_WEBHOOK_SECRET } from 'astro:env/server';
import { json } from '../../lib/http';
import { store, arrived, fire } from '../../lib/crm';
import { booked, signed } from '../../lib/cal';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (!CAL_WEBHOOK_SECRET) return json(503, { error: 'not_configured' });
  const raw = await request.text();
  if (raw.length > 200_000 || !signed(raw, request.headers.get('x-cal-signature-256'), CAL_WEBHOOK_SECRET)) return json(401, { error: 'bad_signature' });
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { error: 'bad_request' });
  }
  try {
    const r = body && typeof body === 'object' ? booked(store, body as Record<string, unknown>) : null;
    if (r) arrived(r.id, r.fresh ? 'New Cal.com booking' : r.what);
    if (r?.what === 'Call booked') void fire(r.id, 'booked');
    // anything else (a ping, another trigger) is acknowledged and ignored
    return json(200);
  } catch (err) {
    // a 500 makes Cal.com retry: the booking is not lost
    console.error('[cal] not saved:', String(err));
    return json(500, { error: 'not_saved' });
  }
};
