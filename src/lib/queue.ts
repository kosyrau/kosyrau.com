// What the owner does next: every open deal that needs something, once, under its strongest reason, the most urgent first.
// And the ready-made follow-up rules that keep deals from falling out of it.
import { day, isClosed, type Lead, type Rule, type Stage, type Store, type Task } from './db.ts';
import { briefOf } from './brief.ts';

export const COLD_DAYS = 7;
/** in the order they are worked through */
export const REASONS = ['waiting', 'checkout', 'late', 'today', 'cold', 'idle'] as const;
export type Next = { lead: Lead; why: (typeof REASONS)[number]; task?: Task };

const HEAT = { hot: 0, warm: 1, cold: 3 };
const UNREAD = 2; // no AI read yet: before a deal known to be cold

export function nextUp(store: Store, now = new Date()): Next[] {
  const today = day(0, now);
  // tasks come nearest first, so the first one of a deal is the one that counts
  const tasks = new Map<number, Task>();
  for (const t of store.tasks()) if (!tasks.has(t.lead_id)) tasks.set(t.lead_id, t);
  const first = store.stages()[0].key;
  const why = (l: Lead, t?: Task): Next['why'] | undefined => {
    // a buyer who left PayPal without paying is no letter to answer, but nobody is closer to paying
    if (l.waiting_at) return l.source === 'payment' && l.waiting_at === l.created_at ? 'checkout' : 'waiting';
    if (isClosed(l.status)) return;
    if (t && t.due < today) return 'late';
    if (t && t.due === today) return 'today';
    if (l.status !== first && +now - Date.parse(l.updated_at) >= COLD_DAYS * 86_400_000) return 'cold';
    return t ? undefined : 'idle';
  };
  const heat = (l: Lead) => HEAT[briefOf(l)?.hot as keyof typeof HEAT] ?? UNREAD;
  const since = (n: Next) => n.lead.waiting_at ?? (n.task ? `${n.task.due}T${n.task.time || '24'}` : n.lead.updated_at);
  return store
    .leads()
    .flatMap((lead): Next[] => {
      const task = tasks.get(lead.id);
      const reason = why(lead, task);
      return reason ? [{ lead, why: reason, task: reason === 'late' || reason === 'today' ? task : undefined }] : [];
    })
    .sort((a, b) => REASONS.indexOf(a.why) - REASONS.indexOf(b.why) || (a.why === 'today' ? 0 : heat(a.lead) - heat(b.lead)) || since(a).localeCompare(since(b)));
}

type Draft = Pick<Rule, 'stage' | 'days' | 'action' | 'arg' | 'due'>;
/** Follow-ups most deals need, added with one press. They give the owner tasks and close dead deals; none writes to a client. */
export function recipes(stages: Stage[]): { id: string; name: string; what: string; rules: Draft[] }[] {
  const open = stages.filter((s) => !isClosed(s.key));
  // the owner may have renamed or removed the default stage: the last open one is where an offer waits for a yes
  const offer = open.find((s) => s.key === 'proposal') ?? open.at(-1)!;
  const name = `“${offer.name}”`;
  const task = (stage: string, days: number, arg: string): Draft => ({ stage, days, action: 'task', arg, due: 0 });
  return [
    { id: 'chase', name: 'Chase the proposal', what: `Three tasks while a deal is quiet in ${name}: after 3, 7 and 14 days.`, rules: [task(offer.key, 3, 'Ask if there are questions about the proposal'), task(offer.key, 7, 'Send one useful example and ask for a decision'), task(offer.key, 14, 'Last letter: is this still of interest?')] },
    { id: 'close', name: 'Close dead deals', what: `A deal quiet in ${name} for 30 days moves to Lost, so the forecast stays honest.`, rules: [{ stage: offer.key, days: 30, action: 'move', arg: 'lost', due: 0 }] },
    { id: 'review', name: 'Ask for a review', what: 'Two weeks after a win: a task to ask for a review and an introduction.', rules: [task('won', 14, 'Ask for a review and who else could use this')] },
    { id: 'again', name: 'Second sale', what: 'Two months after a win: a task to offer the next step.', rules: [task('won', 60, 'Offer the next step: what else takes their time?')] },
  ];
}
export const sameRule = (a: Draft, b: Draft) => a.stage === b.stage && a.days === b.days && a.action === b.action && a.arg === b.arg;
