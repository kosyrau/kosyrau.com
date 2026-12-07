// POST /api/paypal/order { service, name, email, note, lang, agree } → { url }
// Keeps the buyer as a deal in the CRM first, so what they typed is not lost if they never come back from PayPal,
// then creates the order and answers with PayPal's own page, where the payment is made.
import type { APIRoute } from 'astro';
import { PAYPAL_CLIENT_ID, PAYPAL_SECRET, PAYPAL_ENV } from 'astro:env/server';
import en from '../../../i18n/en.json';
import { href, isLang } from '../../../i18n';
import { buyable } from '../../../data/services';
import { site as brand } from '../../../data/site';
import { allow } from '../../../lib/limit';
import { json, readJson, str } from '../../../lib/http';
import { store } from '../../../lib/crm';
import { createOrder } from '../../../lib/paypal';

export const prerender = false;

export const POST: APIRoute = async ({ request, clientAddress, url, site }) => {
  if (!PAYPAL_CLIENT_ID || !PAYPAL_SECRET) return json(503, { error: 'not_configured' });
  if (!allow(`pay:${clientAddress}`, 20)) return json(429, { error: 'rate_limited' });
  const b = await readJson(request);
  const service = buyable(b?.service);
  const lang = b?.lang;
  const buyer = { name: str(b?.name, 120), email: str(b?.email, 200), message: str(b?.note, 2000), lang: isLang(lang) ? lang : 'en' };
  // `website` is the honeypot: people never see it, bots fill it
  if (!b || !service || str(b.website, 10) || b.agree !== true || !buyer.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyer.email)) return json(400, { error: 'bad_request' });

  let ref = '';
  try {
    // shortcut: every attempt is a new deal, so a buyer who cancels and tries again shows twice (under one contact);
    // reuse the open deal of the same email and service if that gets noisy.
    ref = String(store.addLead({ ...buyer, service: service.id, source: 'payment', amount: service.price }));
  } catch (err) {
    // the payment can still go through: PayPal sends the payer's name and email with it
    console.error('[paypal] buyer not saved to CRM:', String(err), JSON.stringify(buyer));
  }
  try {
    // PayPal sends the buyer back to the checkout page in their language; the public address, not the one the proxy calls
    const page = new URL(href(buyer.lang, `/checkout/${service.id}`), import.meta.env.DEV ? url : site).href;
    const order = await createOrder(
      { clientId: PAYPAL_CLIENT_ID, secret: PAYPAL_SECRET, env: PAYPAL_ENV },
      { id: service.id, price: service.price, description: `${en.services.items[service.id].name} — ${brand.domain}` },
      { ref, email: buyer.email, brand: brand.domain, back: page, cancel: `${page}?cancelled=1` },
    );
    return json(200, { url: order.url });
  } catch (err) {
    console.error('[paypal]', String(err));
    return json(502, { error: 'paypal_failed' });
  }
};
