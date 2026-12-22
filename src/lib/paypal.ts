// PayPal Orders v2 over plain fetch. No SDK: three calls is all checkout needs.
export type PayPalCfg = { clientId: string; secret: string; env: 'sandbox' | 'live' };

const api = (env: PayPalCfg['env']) => `https://api-m.${env === 'live' ? '' : 'sandbox.'}paypal.com`;

// shortcut: asks for a new OAuth token on every call — fine at this volume;
// cache it (tokens live ~9 hours) if checkout traffic grows.
async function call(cfg: PayPalCfg, path: string, body: unknown = {}) {
  const auth = await fetch(`${api(cfg.env)}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      authorization: `Basic ${btoa(`${cfg.clientId}:${cfg.secret}`)}`,
      'content-type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });
  if (!auth.ok) throw new Error(`PayPal auth failed: ${auth.status}`);
  const { access_token } = await auth.json();
  const res = await fetch(`${api(cfg.env)}${path}`, {
    method: 'POST',
    headers: {
      authorization: `Bearer ${access_token}`,
      'content-type': 'application/json',
      // the whole order in the answer (by default PayPal promises only its id, status and links)
      prefer: 'return=representation',
      // PayPal asks for a key of the request when an order names how it will be paid
      'paypal-request-id': crypto.randomUUID(),
    },
    body: JSON.stringify(body),
  });
  return { ok: res.ok, status: res.status, data: (await res.json().catch(() => ({}))) as any };
}

/** The amount always comes from the server-side catalogue, never from the browser.
 *  The buyer pays on PayPal's own page (the returned `url`); PayPal then sends them to `back` with ?token=<order id>,
 *  or to `cancel` if they give up. `ref` comes back with the payment: it says whose order this was. */
export async function createOrder(
  cfg: PayPalCfg,
  item: { id: string; price: number; description: string },
  buyer: { ref: string; email: string; brand: string; back: string; cancel: string },
) {
  const { ok, status, data } = await call(cfg, '/v2/checkout/orders', {
    intent: 'CAPTURE',
    purchase_units: [
      {
        reference_id: item.id,
        ...(buyer.ref && { custom_id: buyer.ref }),
        description: item.description.slice(0, 127),
        amount: { currency_code: 'USD', value: item.price.toFixed(2) },
      },
    ],
    payment_source: {
      paypal: {
        // PayPal starts its form with this address; one it might refuse is left out, so it can never stop a payment
        ...(/^[\w.+-]+@[a-z\d-]+(\.[a-z\d-]+)+$/i.test(buyer.email) && { email_address: buyer.email }),
        experience_context: { brand_name: buyer.brand, user_action: 'PAY_NOW', shipping_preference: 'NO_SHIPPING', return_url: buyer.back, cancel_url: buyer.cancel },
      },
    },
  });
  const url = data.links?.find((l: { rel: string }) => l.rel === 'payer-action' || l.rel === 'approve')?.href;
  if (!ok || typeof data.id !== 'string' || typeof url !== 'string') throw new Error(`PayPal create order failed: ${status} ${data.details?.[0]?.issue ?? ''}`);
  return { id: data.id as string, url: url as string };
}

/** Capture an approved order and confirm PayPal took exactly the catalogue price.
 *  When PayPal refuses, `issue` is its reason: ORDER_ALREADY_CAPTURED (the buyer came back a second time),
 *  ORDER_NOT_APPROVED (they left PayPal without paying). */
export async function captureOrder(cfg: PayPalCfg, orderId: string, priceOf: (serviceId: string) => number | undefined) {
  if (!/^[A-Z0-9]{8,32}$/.test(orderId)) return { ok: false as const, issue: undefined };
  const { ok, data } = await call(cfg, `/v2/checkout/orders/${orderId}/capture`);
  const unit = data.purchase_units?.[0];
  const capture = unit?.payments?.captures?.[0];
  const price = priceOf(unit?.reference_id);
  const paid =
    ok &&
    data.status === 'COMPLETED' &&
    // PENDING = PayPal holds the payment for review; the money is on its way, the owner sees the status
    (capture?.status === 'COMPLETED' || capture?.status === 'PENDING') &&
    price !== undefined &&
    capture.amount?.currency_code === 'USD' &&
    capture.amount?.value === price.toFixed(2);
  if (!paid) return { ok: false as const, issue: ok ? undefined : (data.details?.[0]?.issue as string | undefined) };
  return {
    ok: true as const,
    service: unit.reference_id as string,
    amount: capture.amount.value as string,
    captureId: capture.id as string,
    captureStatus: capture.status as string,
    /** cents PayPal kept; it names them once the payment is complete, a payment under review has none yet */
    fee: Math.round(Number(capture.seller_receivable_breakdown?.paypal_fee?.value ?? 0) * 100) || 0,
    payerEmail: data.payer?.email_address as string | undefined,
    payerName: [data.payer?.name?.given_name, data.payer?.name?.surname].filter(Boolean).join(' '),
    ref: (unit.custom_id ?? capture.custom_id) as string | undefined,
  };
}

/**
 * The deal, the amount and the expected payment it covers, if any, in a pay link's order reference
 * ("deal-<id>-<cents>" or "deal-<id>-<cents>-<line>", made by /api/paypal/order).
 */
export function dealRef(ref: unknown) {
  const m = typeof ref === 'string' ? /^deal-(\d{1,12})-(\d{1,12})(?:-(\d{1,12}))?$/.exec(ref) : null;
  return m && Number(m[2]) > 0 ? { id: Number(m[1]), price: Number(m[2]) / 100, ...(m[3] && { line: Number(m[3]) }) } : undefined;
}
