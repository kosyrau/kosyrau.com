// Counting: whole cents in, whole cents out. What a deal asks its client for now, a payment plan, the periods an accountant thinks in.
import { day, REFUND, type Money } from './db.ts';

/** "1,234.5", "1234,50" or 1234.5 → 123450; 0 for anything that is not money */
export function toCents(v: unknown) {
  const s = String(v ?? '').replace(/[\s$€]/g, '');
  // a comma before exactly three digits separates thousands, else it is the decimal mark many countries type
  const n = Number(/,\d{3}(?!\d)/.test(s) ? s.replaceAll(',', '') : s.replace(',', '.'));
  return Number.isFinite(n) && n > 0 && n < 1e10 ? Math.round(n * 100) : 0;
}
const whole = new Intl.NumberFormat('en', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const exact = new Intl.NumberFormat('en', { style: 'currency', currency: 'USD' });
/** 123400 → "$1,234.00": in a column every sum has its cents, so they line up */
export const exactly = (cents: number) => exact.format(cents / 100);
/** 123400 → "$1,234", 123450 → "$1,234.50": a sum on the page is the sum in the books */
export const cash = (cents: number) => (cents % 100 ? exact : whole).format(cents / 100);

/** The ways to pay the site promises (services notes, Terms): all at once, half and half, by three stages. */
export const PLANS = { full: [100], half: [50, 50], stages: [40, 30, 30] } as const;
export const isPlan = (v: unknown): v is keyof typeof PLANS => typeof v === 'string' && Object.hasOwn(PLANS, v);
/** Splits a sum by the plan's shares; the last part takes the cents that do not divide, so the parts add up to the sum. */
export function split(cents: number, plan: keyof typeof PLANS, today = day()): { what: string; cents: number; due: string }[] {
  const shares = PLANS[plan];
  let left = cents;
  return shares.map((p, i) => {
    const part = i === shares.length - 1 ? left : Math.round((cents * p) / 100);
    left -= part;
    return { what: shares.length === 1 ? 'Payment' : `Payment ${i + 1} of ${shares.length} (${p}%)`, cents: part, due: addMonths(today, i) };
  });
}
/** the same day some months later; the 31st falls on the last day of a shorter month */
export function addMonths(date: string, n: number) {
  const [y, m, d] = date.split('-').map(Number);
  const last = new Date(y, m - 1 + n + 1, 0);
  return day(0, new Date(last.getFullYear(), last.getMonth(), Math.min(d, last.getDate())));
}

/** What the deal's pay link asks for now: the nearest line still expected, else what is left of the budget. */
export function dueNow(amount: number, lines: Money[]): { cents: number; line?: Money; part?: [n: number, of: number] } {
  const all = lines.filter((m) => m.dir === 'in');
  const line = all.find((m) => !m.paid);
  if (line) return { cents: line.cents, line, part: all.length > 1 ? [all.indexOf(line) + 1, all.length] : undefined };
  return { cents: Math.max(0, Math.round(amount * 100) - paidOf(lines)) };
}
/** cents received, refunds taken off */
export const paidOf = (lines: Money[]) => lines.reduce((a, m) => a + (!m.paid ? 0 : m.dir === 'in' ? m.cents : m.cat === REFUND ? -m.cents : 0), 0);

export type Totals = { got: number; fees: number; costs: number; profit: number };
/** received, kept by payment systems, spent, and what is left */
export function totals(lines: Money[]): Totals {
  const t = { got: 0, fees: 0, costs: 0 };
  for (const m of lines) {
    if (!m.paid) continue;
    t[m.dir === 'in' ? 'got' : 'costs'] += m.cents;
    t.fees += m.fee;
  }
  return { ...t, profit: t.got - t.fees - t.costs };
}

export type Period = { key: string; label: string; from: string; to: string };
export const PERIODS = [['', 'This month'], ['last', 'Last month'], ['quarter', 'Quarter'], ['year', 'Year'], ['all', 'All time']] as const;
const name = (y: number, m: number) => new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(new Date(y, m, 15));
/**
 * A calendar period, from its first day to the day after its last, and the one before it to compare with: "last", "quarter", "year", "all",
 * a month as "2026-11"; anything else is this month.
 */
export function period(key: string | null, now = new Date()): Period & { before?: Period } {
  const [y, m] = [now.getFullYear(), now.getMonth()];
  const span = (k: string, label: string, from: Date, to: Date): Period => ({ key: k, label, from: day(0, from), to: day(0, to) });
  const month = (yy: number, mm: number, k = ''): Period => span(k, name(new Date(yy, mm).getFullYear(), new Date(yy, mm).getMonth()), new Date(yy, mm, 1), new Date(yy, mm + 1, 1));
  const quarter = (q: number): Period => span('quarter', `Q${(((q % 4) + 4) % 4) + 1} ${y + Math.floor(q / 4)}`, new Date(y, q * 3, 1), new Date(y, q * 3 + 3, 1));
  const year = (yy: number): Period => span('year', String(yy), new Date(yy, 0, 1), new Date(yy + 1, 0, 1));
  const pick = /^(20\d\d)-(0[1-9]|1[0-2])$/.exec(key ?? '');
  if (pick) return { ...month(Number(pick[1]), Number(pick[2]) - 1, key!), before: month(Number(pick[1]), Number(pick[2]) - 2) };
  if (key === 'last') return { ...month(y, m - 1, 'last'), before: month(y, m - 2) };
  if (key === 'quarter') return { ...quarter(Math.floor(m / 3)), before: quarter(Math.floor(m / 3) - 1) };
  if (key === 'year') return { ...year(y), before: year(y - 1) };
  if (key === 'all') return { key, label: 'All time', from: '', to: '9' };
  return { ...month(y, m), before: month(y, m - 1) };
}
