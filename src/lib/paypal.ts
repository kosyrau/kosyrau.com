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
    headers: { authorization: `Bearer ${access_token}`, 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  return { ok: res.ok, status: res.status, data: (await res.json().catch(() => ({}))) as any };
}

/** The amount always comes from the server-side catalogue, never from the browser. */
export async function createOrder(cfg: PayPalCfg, item: { id: string; price: number; description: string }) {
  const { ok, status, data } = await call(cfg, '/v2/checkout/orders', {
    intent: 'CAPTURE',
    purchase_units: [
      {
        reference_id: item.id,
        description: item.description.slice(0, 127),
        amount: { currency_code: 'USD', value: item.price.toFixed(2) },
      },
    ],
  });
  if (!ok || typeof data.id !== 'string') throw new Error(`PayPal create order failed: ${status}`);
  return data.id as string;
}

/** Capture an approved order and confirm PayPal took exactly the catalogue price. */
export async function captureOrder(cfg: PayPalCfg, orderId: string, priceOf: (serviceId: string) => number | undefined) {
  if (!/^[A-Z0-9]{8,32}$/.test(orderId)) return { ok: false as const };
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
  if (!paid) return { ok: false as const };
  return {
    ok: true as const,
    service: unit.reference_id as string,
    amount: capture.amount.value as string,
    captureId: capture.id as string,
    captureStatus: capture.status as string,
    payerEmail: data.payer?.email_address as string | undefined,
    payerName: [data.payer?.name?.given_name, data.payer?.name?.surname].filter(Boolean).join(' '),
  };
}
