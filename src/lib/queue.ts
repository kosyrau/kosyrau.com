// What the owner does next: every open deal that needs something, once, under its strongest reason, the most urgent first.
// And the ready-made follow-up rules that keep deals from falling out of it.
import { day, isClosed, leftCheckout, type Lead, type Money, type Rule, type Stage, type Store, type Task } from './db.ts';
import { briefOf } from './brief.ts';

export const COLD_DAYS = 7;
/** in the order they are worked through */
export const REASONS = ['waiting', 'checkout', 'owed', 'late', 'today', 'bill', 'cold', 'idle'] as const;
export type Next = {
  lead: Lead; why: (typeof REASONS)[number]; task?: Task;
  /** the deal's other tasks due by today: the queue names one */
  more: number;
  /** the payment that is overdue */
  owes?: Money;
  /** cents of the budget nobody has asked for */
  rest?: number;
};

const HEAT = { hot: 0, warm: 1, cold: 3 };
const UNREAD = 2; // no AI read yet: before a deal known to be cold

export function nextUp(store: Store, now = new Date()): Next[] {
  const today = day(0, now);
  // tasks come nearest first, so the first one of a deal is the one that counts
  const tasks = new Map<number, Task>();
  const due = new Map<number, number>();
  for (const t of store.tasks()) {
    if (!t.lead_id) continue;
    if (!tasks.has(t.lead_id)) tasks.set(t.lead_id, t);
    if (t.due <= today) due.set(t.lead_id, (due.get(t.lead_id) ?? 0) + 1);
  }
  const owes = new Map<number, Money>();
  for (const m of store.owed()) if (m.lead_id && m.due < today && !owes.has(m.lead_id)) owes.set(m.lead_id, m);
  const rest = new Map(store.unplanned().map((x) => [x.id, x.cents]));
  const first = store.stages()[0].key;
  const why = (l: Lead, t?: Task): Next['why'] | undefined => {
    if (l.waiting_at) return leftCheckout(l) ? 'checkout' : 'waiting';
    if (owes.has(l.id)) return 'owed';
    // a won deal still has its work to do and its money to come; a lost one has nothing
    if (t && t.due < today) return 'late';
    if (t && t.due === today) return 'today';
    if (rest.has(l.id)) return 'bill';
    if (isClosed(l.status)) return;
    if (l.status !== first && +now - Date.parse(l.updated_at) >= COLD_DAYS * 86_400_000) return 'cold';
    return t ? undefined : 'idle';
  };
  const heat = (l: Lead) => HEAT[briefOf(l)?.hot as keyof typeof HEAT] ?? UNREAD;
  const since = (n: Next) => n.lead.waiting_at ?? n.owes?.due ?? (n.task ? `${n.task.due}T${n.task.time || '24'}` : n.lead.updated_at);
  return store
    .leads()
    .flatMap((lead): Next[] => {
      const task = tasks.get(lead.id);
      const reason = why(lead, task);
      const on = reason === 'late' || reason === 'today' ? task : undefined;
      return reason ? [{ lead, why: reason, task: on, more: (due.get(lead.id) ?? 0) - (on ? 1 : 0), owes: reason === 'owed' ? owes.get(lead.id) : undefined, rest: reason === 'bill' ? rest.get(lead.id) : undefined }] : [];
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
