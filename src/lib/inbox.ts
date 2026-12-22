// What comes into the CRM from outside: Telegram messages and letters, and what the owner writes or presses in the
// alerts chat. No network here: the caller sends the replies.
import { day, isClosed, type Event, type Lead, type Store } from './db.ts';
import { cash } from './money.ts';

export type TgMessage = { chat: string; name: string; text: string; lang?: string };

const texts = {
  hello: ['Hi! Write your question here and Vitali will reply in this chat.', 'Здравствуйте! Напишите ваш вопрос здесь — Виталий ответит в этом чате.'],
  got: ['Thanks, your message is received. Vitali will reply here soon.', 'Спасибо, сообщение получено. Виталий скоро ответит здесь.'],
  linked: ["Connected. Vitali's messages will come to this chat, and you can reply right here.", 'Готово. Сообщения от Виталия будут приходить сюда, отвечать можно здесь же.'],
};

/**
 * One message to the bot. Returns what to answer the sender, what to tell the owner and the deal it concerns;
 * `wrote` when a known client wrote to their deal (rules started by a reply run then).
 *   /start owner-<code>   the owner's chat for CRM notices (the one-time code is shown in the CRM settings); the owner's
 *                         messages after that go to onOwner
 *   /start c<id>-<sig>    a contact opened their personal link: the chat is bound to that contact
 *   anything else         goes to the feed of the sender's deal; an unknown sender becomes a new deal
 */
export function onTelegram(store: Store, m: TgMessage, sign: (client: number) => string): { reply?: string; alert?: string; lead?: number; wrote?: boolean } {
  const t = (key: keyof typeof texts) => texts[key][m.lang?.startsWith('ru') ? 1 : 0];
  const start = /^\/start(?:\s+(\S+))?$/.exec(m.text.trim());
  const arg = start?.[1] ?? '';

  const code = store.kv('tg_code');
  if (code && arg === `owner-${code}`) {
    store.setKv('tg_owner', m.chat);
    store.setKv('tg_code', ''); // the link works once
    return { reply: `Done: CRM alerts will come to this chat.\n\n${HELP}` };
  }

  const [, id, sig] = /^c(\d+)-(\w+)$/.exec(arg) ?? [];
  if (id && sig === sign(Number(id)) && store.linkTg(Number(id), m.chat)) {
    const lead = store.dealOf('tg', m.chat);
    if (lead) store.say(lead, 'auto', 'The client connected Telegram: you can now message them from the deal.');
    return { reply: t('linked'), alert: `${m.name} connected Telegram`, lead };
  }
  if (start) return { reply: t('hello') };

  const known = store.dealOf('tg', m.chat);
  if (known) {
    store.say(known, 'tg_in', m.text);
    return { alert: `Telegram · ${m.name}: ${m.text}`, lead: known, wrote: true };
  }
  const lead = store.addLead({ name: m.name, message: m.text, source: 'telegram', tg: m.chat, lang: m.lang?.slice(0, 2) });
  return { reply: t('got'), alert: `New request from Telegram · ${m.name}: ${m.text}`, lead };
}

const QUOTE = [/^>/, /^On .+wrote:$/, /<\S+@\S+>:$/, /^-{2,} ?(Original Message|Исходное сообщение)/i, /^(From|От): .+/];
/** The new part of a reply: the text above the quoted earlier letter (the whole text when nothing is above it). */
export function reply(text: string) {
  const lines = text.replace(/\r/g, '').split('\n');
  // Gmail wraps a long "On <date> <name> <address>" line and leaves "wrote:" on the next one
  const cut = lines.findIndex((l, i) => QUOTE.some((r) => r.test(l.trim())) || (l.startsWith('On ') && lines[i + 1]?.trim() === 'wrote:'));
  const fresh = (cut < 0 ? lines : lines.slice(0, cut)).join('\n').trim();
  return (fresh || text.trim()).slice(0, 10_000);
}

// shortcut: only the entities mail programs commonly write are decoded and the rest stay as written; take a decoder library if letters start showing `&name;`
const ENTITY: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', mdash: '—', ndash: '–', laquo: '«', raquo: '»', hellip: '…' };
const entity = (all: string, e: string) => {
  if (e[0] !== '#') return ENTITY[e.toLowerCase()] ?? all;
  const code = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1));
  return code <= 0x10ffff ? String.fromCodePoint(code) : all;
};
/**
 * The text of a letter that came as HTML only: block ends become line breaks and the markup goes.
 * Like reply(), it keeps what stands above the quoted earlier letter, or everything when nothing does.
 * Every pattern ends at the closing mark or at the end of the text, so a broken letter cannot make it crawl.
 */
export function plainOf(html: string) {
  const text = (s: string) =>
    s
      .replace(/<(head|style|script)\b[\s\S]*?(?:<\/\1>|$)|<!--[\s\S]*?(?:-->|$)/gi, '')
      .replace(/<br\s*\/?>|<\/(p|div|tr|li|h[1-6])>/gi, '\n')
      .replace(/<[^>]*(?:>|$)/g, '')
      .replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, entity)
      .replace(/[ \t\u00a0]+/g, ' ')
      .replace(/ ?\n ?/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  const quote = html.search(/<blockquote\b/i);
  return (quote > 0 && text(html.slice(0, quote))) || text(html);
}

/** A letter from a known contact goes to the feed of their deal; other senders are not the CRM's business. Returns the deal. */
export function onMail(store: Store, m: { from: string; subject: string; text: string }) {
  const lead = store.dealOf('email', m.from);
  if (lead) store.say(lead, 'mail_in', reply(m.text), m.subject.slice(0, 300));
  return lead;
}

// ── the owner's alerts chat ───────────────────────────────────────────────
/** A button under a message in the alerts chat: a link, or an action the bot runs (callback data, at most 64 bytes). */
export type Button = { text: string; url: string } | { text: string; data: string };

const HELP = [
  'This is your CRM alerts chat.',
  '• Reply to an alert to write to that client: by Telegram or email, the way they last wrote.',
  '• Reply to an alert with /note and text to add a note to the deal.',
  '• /today: tasks for today and who is waiting for your answer.',
  '• /find and a name, email or company: find a deal.',
].join('\n');

/**
 * The deal an alert is about: the alert's last line is that deal's link alone (lines of what was done since then aside).
 * Lists (/find, /today) end their lines with links too, but never with a bare one: a reply to a list goes to nobody.
 */
export const alertDeal = (text = '') => Number(/^https?:\/\/\S+\/crm\/lead\/(\d+)$/.exec(text.split('\n').filter((l) => !l.startsWith('✓ ')).at(-1)?.trim() ?? '')?.[1]) || undefined;

/** Under an alert about a deal: open it, a task for tomorrow, the next open stage (never a closing one in one tap). */
export function dealButtons(store: Store, id: number, base: string): Button[][] {
  const l = store.lead(id);
  if (!l) return [];
  const stages = store.stages();
  // a website chat is before the first stage: its next stage is the first one
  const next = isClosed(l.status) ? undefined : stages[stages.findIndex((s) => s.key === l.status) + 1];
  return [[
    { text: 'Open', url: `${base}/crm/lead/${id}` },
    { text: 'Task for tomorrow', data: `tk:${id}` },
    ...(next && !isClosed(next.key) ? [{ text: `→ ${next.name}`, data: `mv:${id}:${next.key}` }] : []),
  ]];
}

/** The owner's day: tasks due today or overdue, each with a Done button, and the deals whose client waits for an answer. */
export function today(store: Store, base: string) {
  const now = day();
  const due = store.tasks().filter((t) => t.due <= now);
  const tasks = due.slice(0, 10);
  const late = store.owed().filter((m) => m.due < now);
  const waiting = store.leads({ waiting: true }).sort((a, b) => a.waiting_at!.localeCompare(b.waiting_at!));
  const deal = (id: number) => `${base}/crm/lead/${id}`;
  const lines = [
    ...(due.length ? [`Tasks for today: ${due.length}`, ...tasks.map((t, i) => `${i + 1}. ${t.due < now ? 'Overdue · ' : ''}${t.time && `${t.time} `}${t.text}${t.lead_id ? ` · ${t.name} ${deal(t.lead_id)}` : ''}`)] : []),
    ...(due.length > tasks.length ? [`…and ${due.length - tasks.length} more`] : []),
    ...(waiting.length ? [...(due.length ? [''] : []), `Awaiting your answer: ${waiting.length}`, ...waiting.slice(0, 10).map((l) => `• ${l.name}${l.company && `, ${l.company}`} ${deal(l.id)}`)] : []),
    ...(late.length ? [...(due.length || waiting.length ? [''] : []), `Overdue payments: ${late.length}`, ...late.slice(0, 10).map((m) => `• ${cash(m.cents)} · ${m.name}, due ${m.due}${m.lead_id ? ` ${deal(m.lead_id)}` : ''}`)] : []),
  ];
  return {
    empty: !lines.length,
    text: lines.length ? [...lines, '', `${base}/crm/desk`].join('\n') : 'Nothing due today, and nobody is waiting for your answer.',
    buttons: tasks.map((t, i): Button[] => [{ text: `✓ ${i + 1}. ${t.text}`.slice(0, 60), data: `dn:${t.id}` }]),
  };
}

export type OwnerReply = { reply: string; buttons?: Button[][]; send?: { lead: number; via: 'tg' | 'mail'; subject: string; text: string } };
/**
 * A message the owner writes in the alerts chat. `replyTo` is the text of the message it replies to.
 * A reply to an alert is a message to that client (sent by the caller), or with /note a note in the deal.
 */
export function onOwner(store: Store, m: { text: string; replyTo?: string }, base: string): OwnerReply {
  const text = m.text.trim();
  const id = alertDeal(m.replyTo);
  const l = id ? store.lead(id) : undefined;
  const [, cmd = '', rest = ''] = /^\/(\w+)(?:@\w+)?\s*([\s\S]*)$/.exec(text) ?? [];
  if (cmd === 'note') {
    if (!l) return { reply: 'Reply to an alert about a deal with /note and the text.' };
    if (!rest.trim()) return { reply: 'Write the note after /note.' };
    store.say(l.id, 'note', rest.trim());
    return { reply: `Note added to ${l.name}.` };
  }
  if (cmd === 'today') {
    const t = today(store, base);
    return { reply: t.text, buttons: t.buttons };
  }
  if (cmd === 'find') {
    const q = rest.trim();
    if (!q) return { reply: 'Write a name, email or company after /find.' };
    const stage = Object.fromEntries(store.stages().map((s) => [s.key, s.name]));
    const found = store.leads({ q }).slice(0, 5);
    return { reply: found.length ? found.map((x) => `• ${x.name}${x.company && `, ${x.company}`} · ${stage[x.status] ?? x.status} · ${base}/crm/lead/${x.id}`).join('\n') : `Nothing found for “${q}”.` };
  }
  if (!l || cmd || !text) return { reply: m.replyTo !== undefined && !l && !cmd ? `That message is not about a deal: reply to an alert that ends with a link to one.\n\n${HELP}` : HELP };

  const { via, subject } = answerBy(l, store.events(l.id));
  if (!via) return { reply: `${l.name} has no Telegram or email yet: nothing to send to. The message was not saved.` };
  return { reply: '', send: { lead: l.id, via, subject: subject || 'Your request', text } };
}

/**
 * How to answer a client: the channel they last wrote from, else Telegram if they connected it, else email; and the subject
 * that continues their letters ('' before the first one). `can` leaves out a channel that is not connected.
 */
export function answerBy(l: Pick<Lead, 'email' | 'tg'>, events: Event[], can = { mail: true, tg: true }) {
  const last = events.find((e) => e.kind === 'tg_in' || e.kind === 'mail_in')?.kind;
  const mail = can.mail && !!l.email && !l.email.endsWith('.invalid');
  const via: 'tg' | 'mail' | undefined = can.tg && l.tg && (last !== 'mail_in' || !mail) ? 'tg' : mail ? 'mail' : undefined;
  const subject = events.find((e) => (e.kind === 'mail_in' || e.kind === 'mail_out') && e.subject)?.subject ?? '';
  return { via, subject: !subject || /^re:/i.test(subject) ? subject : `Re: ${subject}` };
}

// ── where a visitor came from ─────────────────────────────────────────────
/**
 * The visitor's first visit as the site's pages kept it in their browser (Base.astro: the referrer and the first page,
 * UTM tags included) → the deal's channel and landing page. A tagged link names its channel ("linkedin · launch"),
 * else the site that sent them ("google.com"), else "direct". The browser sends it, so it is only trusted as text.
 */
export function firstTouch(v: unknown): { origin: string; landing: string } {
  // whatever the browser sent, a request is saved: a broken value only loses where the visitor came from
  try {
    const f: unknown = typeof v === 'string' ? JSON.parse(v.slice(0, 2000)) : null;
    const { ref, page: path } = (f && typeof f === 'object' ? f : {}) as { ref?: unknown; page?: unknown };
    const page = typeof path === 'string' && /^\/(?![/\\])/.test(path) ? new URL(path, 'https://kosyrau.com') : undefined;
    if (!page) return { origin: '', landing: '' };
    const utm = (k: string) => (page.searchParams.get(`utm_${k}`) ?? '').trim().toLowerCase().replace(/\s+/g, ' ').slice(0, 60);
    let from = '';
    try {
      if (typeof ref === 'string' && ref) from = new URL(ref).hostname.replace(/^www\./, '');
    } catch {}
    return { origin: (utm('source') ? [utm('source'), utm('campaign')].filter(Boolean).join(' · ') : from || 'direct').slice(0, 100), landing: page.pathname.slice(0, 200) };
  } catch {
    return { origin: '', landing: '' };
  }
}
