// What visitors do on the public site, as plain daily totals: no cookie, no id, no address is kept, only "on this day,
// in this section, this happened N times". The CRM's Analytics page shows them as the way from a visit to a request.
import type { Store } from './db.ts';

export const HITS = ['visit', 'tool', 'chat', 'quiz', 'call', 'form', 'checkout', 'ideas', 'sent', 'booked'] as const;
export type Hit = (typeof HITS)[number];
const SECTIONS = ['home', 'services', 'audit', 'cases', 'work', 'products', 'for', 'lab', 'blog', 'about', 'contact'];
export type Tally = Partial<Record<string, number>>;

export const isHit = (v: unknown): v is Hit => HITS.includes(v as Hit);

/** The section of a page's address: its first part without the language, "home" for the home page, "other" for the rest. */
export function sectionOf(path: string) {
  const parts = path.split('/').filter(Boolean);
  if (/^(es|de|fr|ru)$/.test(parts[0])) parts.shift();
  const first = parts[0] ?? 'home';
  return SECTIONS.includes(first) ? first : 'other';
}

type Kv = Pick<Store, 'kv' | 'setKv'>;
const key = (day: string) => `hits:${day}`;
const read = (store: Kv, day: string): Tally => JSON.parse(store.kv(key(day)) ?? '{}');

export function count(store: Kv, day: string, what: Hit, path: string) {
  const t = read(store, day), k = `${what} ${sectionOf(path)}`;
  t[k] = (t[k] ?? 0) + 1;
  store.setKv(key(day), JSON.stringify(t));
}

/** The totals of the given days: for each section, how many times each thing happened there. */
export function tally(store: Kv, days: string[]) {
  const by: Record<string, Partial<Record<Hit, number>>> = {};
  for (const day of days)
    for (const [k, n] of Object.entries(read(store, day))) {
      const [what, section] = k.split(' ') as [Hit, string];
      (by[section] ??= {})[what] = (by[section][what] ?? 0) + n!;
    }
  return by;
}
