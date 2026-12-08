// Payback of automating one task. Same formula as the blog article "How to calculate the payback of automation".
export type RoiInput = { people: number; hours: number; rate: number; share: number; cost: number };

export function roi({ people, hours, rate, share, cost }: RoiInput) {
  const hoursSaved = people * hours * 4.33 * (share / 100); // 4.33 weeks in a month
  const monthly = hoursSaved * rate;
  return {
    hoursSaved,
    monthly,
    /** months until the build cost is covered; Infinity when nothing is saved */
    payback: monthly > 0 ? cost / monthly : Infinity,
    year: monthly * 12 - cost,
  };
}

/** How far ahead the break-even chart looks, in months: half as long again as the payback, in whole half-years, from one year to ten. */
export const horizon = (payback: number) => (Number.isFinite(payback) ? Math.min(120, Math.max(12, Math.ceil((payback * 1.5) / 6) * 6)) : 12);

/** One ticked line of the "where the hours go" checklist: a rough range of hours a week and the side of the company it sits on. */
export type Leak = { hours: [lo: number, hi: number]; fit: 'automation' | 'growth' };

/** The checklist, line by line with lab.leaks.tasks in the dictionaries: a rough range of hours a week, and the side of the company it sits on. */
export const leakHours: Leak[] = [
  { hours: [3, 8], fit: 'automation' },
  { hours: [2, 5], fit: 'automation' },
  { hours: [2, 6], fit: 'automation' },
  { hours: [3, 8], fit: 'automation' },
  { hours: [2, 6], fit: 'automation' },
  { hours: [1, 3], fit: 'automation' },
  { hours: [2, 5], fit: 'growth' },
  { hours: [1, 4], fit: 'growth' },
  { hours: [2, 5], fit: 'growth' },
  { hours: [1, 3], fit: 'growth' },
];

/** The checklist's verdict: the hours added up and the service that fits. Nothing ticked gives null. */
export function leaks(ticked: Leak[]) {
  if (!ticked.length) return null;
  const lo = ticked.reduce((s, t) => s + t.hours[0], 0), hi = ticked.reduce((s, t) => s + t.hours[1], 0);
  const growth = ticked.reduce((s, t) => s + (t.fit === 'growth' ? t.hours[1] : 0), 0);
  // one leak: an hour's talk settles it. Leaks on both sides (the smaller side at least a third of the hours):
  // rank them in an audit first. Otherwise the side that eats the hours.
  const service = ticked.length === 1 ? 'consult' : Math.min(growth, hi - growth) * 3 >= hi ? 'audit' : growth > hi - growth ? 'growth' : 'automation';
  return { lo, hi, service } as const;
}
