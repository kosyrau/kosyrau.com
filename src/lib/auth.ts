// Single-owner login for the CRM: a password from the environment and a signed, expiring cookie.
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

const sign = (payload: string, secret: string) => createHmac('sha256', secret).update(payload).digest('base64url');

/** Constant-time comparison; hashing first makes both sides the same length. */
export function same(a: string, b: string) {
  const h = (v: string) => createHash('sha256').update(v).digest();
  return timingSafeEqual(h(a), h(b));
}

/** Session token "<expiry>.<hmac>". Changing the password invalidates every session. */
export function issue(secret: string, ttlMs: number, now = Date.now()) {
  const exp = String(now + ttlMs);
  return `${exp}.${sign(exp, secret)}`;
}

export function valid(token: string | undefined, secret: string, now = Date.now()) {
  const [exp, mac] = (token ?? '').split('.');
  return !!exp && !!mac && same(mac, sign(exp, secret)) && Number(exp) > now;
}

const DAYS = 7;
/** the session cookie: name, value and options */
export const session = (secret: string) => ['crm', issue(secret, DAYS * 86_400_000), { path: '/crm', httpOnly: true, sameSite: 'lax', secure: import.meta.env.PROD, maxAge: DAYS * 86_400 }] as const;
/** a valid session older than a day: time to hand out a new one, so whoever works in the CRM is never logged out in the middle */
export const aged = (token: string, now = Date.now()) => Number(token.split('.')[0]) - now < (DAYS - 1) * 86_400_000;
/** where to go after the login: only an address inside the CRM */
export const back = (next: unknown) => (typeof next === 'string' && /^\/crm(?:[/?][^\\]*)?$/.test(next) && !next.startsWith('/crm/login') ? next : '/crm/desk');
