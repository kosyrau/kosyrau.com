// The AI consultant's chat beyond plain text: the blocks it may show (cards, a request form, a slider, questions to ask next)
// and the deal its dialog is kept in. The model only names things; every text, price and link of a card comes from the
// site's own data (the catalogue built in ai.ts), and each block is checked here before it is shown.
import { createHmac, randomUUID } from 'node:crypto';
import { same } from './auth.ts';
import { CHAT, type Store } from './db.ts';
import { firstTouch } from './inbox.ts';

export type Card = { title: string; text: string; price: string; href: string; cta: string };
export type Slider = { label: string; min: number; max: number; step: number; value: number };
/** a line of the cost calculator: a service (paid once) or a monthly plan, at the site's price in USD */
export type CalcItem = { id: string; title: string; price: number; from: boolean; monthly: boolean };
export type Calc = { items: CalcItem[]; /** where the hours and rate sliders start */ start: { hours: number; rate: number }; text: Record<string, string> };
/** the "where the hours go" checklist (lib/roi.ts): its lines, and the services its verdict can point to */
export type Leaks = { tasks: { text: string; hours: [number, number]; fit: 'automation' | 'growth' }[]; fits: Record<string, { name: string; why: string }>; text: Record<string, string> };
/** `note` is the line that stands for the block where only text can go: the model's later turns and the CRM feed */
export type Block = { note: string } & (
  | { type: 'cards'; items: Card[] }
  | { type: 'form'; service: string; need: string }
  | ({ type: 'slider' } & Slider)
  | { type: 'suggest'; items: string[] }
  | ({ type: 'calc'; picked: string[] } & Calc)
  | ({ type: 'leaks' } & Leaks)
  | { type: 'booking'; link: string }
  | { type: 'quiz'; /** where the visitor is, kept in the browser: the answers so far and the step */ chosen?: Record<string, string>; at?: number }
  /** the quiz's offer under its recommendation: five personal ideas by a date, or a 15-minute call (`cal`, empty when booking is off);
   *  `about` = the quiz answers it is for, `sent` = what the visitor left, kept in the browser */
  | { type: 'ideas'; about: Record<string, string>; cal: string; sent?: { contact: string; due: string } }
);
export type Catalog = { cards: Record<'service' | 'plan' | 'project', Record<string, Card>>; sliders: Record<string, Slider>; calc: Calc; leaks: Leaks; /** the Cal.com "user/event", empty when booking is off */ booking: string };

const line = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');

/** A tool call of the model → the block to show; null when the call names nothing the site has. */
export function toBlock(name: string, input: unknown, cat: Catalog): Block | null {
  const i = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>;
  if (name === 'show_cards') {
    const of = Object.hasOwn(cat.cards, String(i.kind)) ? cat.cards[i.kind as keyof Catalog['cards']] : {};
    const ids = [...new Set(Array.isArray(i.ids) ? i.ids : [])].filter((id): id is string => typeof id === 'string' && Object.hasOwn(of, id)).slice(0, 4);
    return ids.length ? { type: 'cards', items: ids.map((id) => of[id]), note: `[cards shown: ${ids.map((id) => of[id].title).join(', ')}]` } : null;
  }
  if (name === 'show_form') {
    const service = typeof i.service === 'string' && (Object.hasOwn(cat.cards.service, i.service) || Object.hasOwn(cat.cards.plan, i.service)) ? i.service : '';
    return { type: 'form', service, need: line(i.need, 400), note: '[request form shown]' };
  }
  if (name === 'ask_number') {
    const s = Object.hasOwn(cat.sliders, String(i.topic)) ? cat.sliders[i.topic as string] : undefined;
    return s ? { type: 'slider', ...s, note: `[slider shown: ${s.label}]` } : null;
  }
  if (name === 'show_calculator') {
    // the visitor ticks and unticks; the model only chooses what starts ticked
    const known = new Map(cat.calc.items.map((x) => [x.id, x.title]));
    const picked = [...new Set(Array.isArray(i.picked) ? i.picked : [])].filter((id): id is string => typeof id === 'string' && known.has(id));
    // the hours the visitor named start the hours slider (within its range); otherwise it starts where the CRM set it
    const hours = Number.isInteger(i.hours) && (i.hours as number) >= 1 && (i.hours as number) <= 80 ? (i.hours as number) : 0;
    const start = hours ? { ...cat.calc.start, hours } : cat.calc.start;
    const said = [...picked.map((id) => known.get(id)), ...(hours ? [`${hours} h a week`] : [])];
    return { type: 'calc', ...cat.calc, start, picked, note: `[cost calculator shown${said.length ? `: ${said.join(', ')}` : ''}]` };
  }
  if (name === 'show_booking') return cat.booking ? { type: 'booking', link: cat.booking, note: '[booking calendar shown]' } : null;
  if (name === 'show_quiz') return { type: 'quiz', note: '[quiz shown]' };
  if (name === 'show_checklist') return { type: 'leaks', ...cat.leaks, note: '[hours checklist shown]' };
  if (name === 'suggest') {
    const items = [...new Set((Array.isArray(i.questions) ? i.questions : []).map((q) => line(q, 90)))].filter(Boolean).slice(0, 3);
    // questions are for the visitor to press, not part of the conversation: no note
    return items.length ? { type: 'suggest', items, note: '' } : null;
  }
  return null;
}

// ── the dialog's deal ──────────────────────────────────────────────────────
// The browser holds a token for its dialog's deal, "<deal>.<hmac>": a visitor can only add to their own dialog.
const key = (store: Store) => store.kv('chat_key') ?? (store.setKv('chat_key', randomUUID()), store.kv('chat_key')!);
export const chatToken = (store: Store, deal: number) => `${deal}.${createHmac('sha256', key(store)).update(`chat${deal}`).digest('base64url')}`;
/** The deal a token was issued for; undefined for a forged token and for a deal the owner has deleted. */
export function chatDeal(store: Store, token: unknown) {
  const id = typeof token === 'string' ? Number(token.split('.')[0]) : NaN;
  return Number.isSafeInteger(id) && same(token as string, chatToken(store, id)) && store.lead(id)?.source === 'chat' ? id : undefined;
}

/** Any deal's token, for a link that brings its client back to it: the Cal.com booking link sent from the CRM. */
export const dealToken = (store: Store, deal: number) => `${deal}.${createHmac('sha256', key(store)).update(`deal${deal}`).digest('base64url')}`;
/** The deal a deal token was issued for; undefined for a forged token or a deleted deal. */
export function dealOfToken(store: Store, token: unknown) {
  const id = typeof token === 'string' ? Number(token.split('.')[0]) : NaN;
  return Number.isSafeInteger(id) && same(token as string, dealToken(store, id)) && store.lead(id) ? id : undefined;
}

/** A visitor's message to the consultant goes to the feed of the dialog's deal; the first one opens the deal, outside the pipeline until the visitor leaves a contact. */
export function hear(store: Store, m: { token?: unknown; text: string; lang: string; page: string; first?: unknown }) {
  let id = chatDeal(store, m.token);
  const fresh = !id;
  if (!id) {
    id = store.addLead({ name: 'Chat visitor', message: m.text, source: 'chat', lang: m.lang, status: CHAT, ...firstTouch(m.first) });
    store.say(id, 'auto', `Conversation with the AI consultant · page ${m.page}`);
  }
  store.say(id, 'chat_in', m.text);
  return { id, fresh, token: chatToken(store, id) };
}
