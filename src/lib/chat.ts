// The AI consultant's chat beyond plain text: the blocks it may show (cards, a request form, a slider, questions to ask next)
// and the deal its dialog is kept in. The model only names things; every text, price and link of a card comes from the
// site's own data (the catalogue built in ai.ts), and each block is checked here before it is shown.
import { createHmac, randomUUID } from 'node:crypto';
import { same } from './auth.ts';
import { CHAT, type Store } from './db.ts';

export type Card = { title: string; text: string; price: string; href: string; cta: string };
export type Slider = { label: string; min: number; max: number; step: number; value: number };
/** `note` is the line that stands for the block where only text can go: the model's later turns and the CRM feed */
export type Block = { note: string } & (
  | { type: 'cards'; items: Card[] }
  | { type: 'form'; service: string; need: string }
  | ({ type: 'slider' } & Slider)
  | { type: 'suggest'; items: string[] }
);
export type Catalog = { cards: Record<'service' | 'plan' | 'project', Record<string, Card>>; sliders: Record<string, Slider> };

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

/** A visitor's message to the consultant goes to the feed of the dialog's deal; the first one opens the deal, outside the pipeline until the visitor leaves a contact. */
export function hear(store: Store, m: { token?: unknown; text: string; lang: string; page: string }) {
  let id = chatDeal(store, m.token);
  const fresh = !id;
  if (!id) {
    id = store.addLead({ name: 'Chat visitor', message: m.text, source: 'chat', lang: m.lang, status: CHAT });
    store.say(id, 'auto', `Conversation with the AI consultant · page ${m.page}`);
  }
  store.say(id, 'chat_in', m.text);
  return { id, fresh, token: chatToken(store, id) };
}
