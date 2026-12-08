// POST /api/paypal/capture { orderID } → { ok } — takes the money after the buyer approved the order
import type { APIRoute } from 'astro';
import { PAYPAL_CLIENT_ID, PAYPAL_SECRET, PAYPAL_ENV } from 'astro:env/server';
import { buyable } from '../../../data/services';
import { allow } from '../../../lib/limit';
import { json, readJson, str } from '../../../lib/http';
import { store, notify, arrived } from '../../../lib/crm';
import { captureOrder } from '../../../lib/paypal';

export const prerender = false;

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!PAYPAL_CLIENT_ID || !PAYPAL_SECRET) return json(503, { error: 'not_configured' });
  if (!allow(`pay:${clientAddress}`, 20)) return json(429, { error: 'rate_limited' });
  const orderId = str((await readJson(request))?.orderID, 40);
  try {
    const result = await captureOrder({ clientId: PAYPAL_CLIENT_ID, secret: PAYPAL_SECRET, env: PAYPAL_ENV }, orderId, (id) => buyable(id)?.price);
    if (!result.ok) return json(402, { ok: false });
    // The money is already taken and recorded by PayPal; a CRM hiccup must not turn that into an error page.
    try {
      const id = store.addLead({
        name: result.payerName || result.payerEmail || 'PayPal buyer',
        email: result.payerEmail ?? `order-${orderId}@paypal.invalid`,
        message: `Paid online. PayPal order ${orderId}, capture ${result.captureId} (${result.captureStatus}).`,
        service: result.service,
        source: 'payment',
        status: 'won',
        amount: Number(result.amount),
      });
      arrived(id, `PayPal payment ${result.amount} USD`);
    } catch (err) {
      console.error('[paypal] paid but not saved to CRM:', String(err), orderId);
    }
    notify({ type: 'payment', orderId, at: new Date().toISOString(), ...result });
    return json(200, { ok: true });
  } catch (err) {
    console.error('[paypal]', String(err));
    return json(502, { ok: false });
  }
};
