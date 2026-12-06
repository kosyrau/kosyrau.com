// The one CRM store of the running server, plus what the pages and API routes share.
import { CRM_DB_PATH, LEAD_WEBHOOK_URL } from 'astro:env/server';
import { createStore, day, type Status } from './db';
import { postWebhook } from './http';
import en from '../i18n/en.json';

export const store = createStore(CRM_DB_PATH);

export const statusLabel: Record<Status, string> = {
  new: 'Новая заявка',
  contacted: 'В работе',
  proposal: 'Предложение',
  won: 'Сделка',
  lost: 'Отказ',
};
export const sourceLabel: Record<string, string> = { form: 'Форма на сайте', payment: 'Оплата PayPal', manual: 'Добавлена вручную' };
const names: Record<string, { name: string } | undefined> = { ...en.services.items, ...en.plans.items };
/** a one-off service or a subscription plan (a plan shows as «Подписка …») */
export const serviceName = (id: string) => (Object.hasOwn(en.plans.items, id) ? `Подписка ${names[id]!.name}` : (names[id]?.name ?? id));
export const usd = new Intl.NumberFormat('ru', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
export const hasWebhook = !!LEAD_WEBHOOK_URL;

const shortDay = new Intl.DateTimeFormat('ru', { day: 'numeric', month: 'short' });
/** How a task's due date reads on a card. A deal in work without a task is the thing to notice. */
export const due = (d: string | null): { text: string; state: 'none' | 'late' | 'today' | 'later' } => {
  if (!d) return { text: 'Нет задач', state: 'none' };
  const date = shortDay.format(new Date(`${d}T12:00`));
  if (d < day()) return { text: `Просрочено · ${date}`, state: 'late' };
  if (d === day()) return { text: 'Сегодня', state: 'today' };
  return { text: d === day(1) ? 'Завтра' : date, state: 'later' };
};

/** Optional automation hook (Zapier / Make / n8n): new request, payment, deal won → e.g. invite the client to Kitchen.co. */
export const notify = (payload: Record<string, unknown>) => {
  if (LEAD_WEBHOOK_URL) postWebhook(LEAD_WEBHOOK_URL, payload).then((ok) => ok || console.error('[webhook] not delivered:', payload.type));
};

/** Moves a deal to a stage; a won deal lets the automation invite the client to Kitchen.co. */
export const move = (id: number, status: Status) => {
  const from = store.move(id, status);
  if (!from || status !== 'won') return;
  const l = store.lead(id)!;
  notify({ type: 'client_won', name: l.name, email: l.email, company: l.company, service: l.service });
};
