// shortcut: in-memory and per-process — resets on restart and is not shared between instances;
// move to Redis/KV when the site runs on more than one instance or on serverless functions.
const hits = new Map<string, number[]>();

/** true while `key` has made fewer than `max` calls in the last `windowMs` */
export function allow(key: string, max: number, windowMs = 3_600_000) {
  const now = Date.now();
  if (hits.size > 10_000) hits.clear();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  const ok = recent.length < max;
  if (ok) recent.push(now);
  hits.set(key, recent);
  return ok;
}
