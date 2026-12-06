// POST /api/paypal/order { service } → { id } — creates a PayPal order for a fixed-price service
import type { APIRoute } from 'astro';
import { PAYPAL_CLIENT_ID, PAYPAL_SECRET, PAYPAL_ENV } from 'astro:env/server';
import en from '../../../i18n/en.json';
import { buyable } from '../../../data/services';
import { allow } from '../../../lib/limit';
import { json, readJson } from '../../../lib/http';
import { createOrder } from '../../../lib/paypal';

export const prerender = false;

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!PAYPAL_CLIENT_ID || !PAYPAL_SECRET) return json(503, { error: 'not_configured' });
  if (!allow(`pay:${clientAddress}`, 20)) return json(429, { error: 'rate_limited' });
  const service = buyable((await readJson(request))?.service);
  if (!service) return json(400, { error: 'bad_request' });
  try {
    const id = await createOrder(
      { clientId: PAYPAL_CLIENT_ID, secret: PAYPAL_SECRET, env: PAYPAL_ENV },
      { id: service.id, price: service.price, description: `${en.services.items[service.id].name} — kosyrau.com` },
    );
    return json(200, { id });
  } catch (err) {
    console.error('[paypal]', String(err));
    return json(502, { error: 'paypal_failed' });
  }
};
