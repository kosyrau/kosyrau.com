// What comes into the CRM from outside: Telegram messages and letters. No network here: the caller sends the replies.
import type { Store } from './db';

export type TgMessage = { chat: string; name: string; text: string; lang?: string };

const texts = {
  hello: ['Hi! Write your question here and Vitali will reply in this chat.', 'Здравствуйте! Напишите ваш вопрос здесь — Виталий ответит в этом чате.'],
  got: ['Thanks, your message is received. Vitali will reply here soon.', 'Спасибо, сообщение получено. Виталий скоро ответит здесь.'],
  linked: ["Connected. Vitali's messages will come to this chat, and you can reply right here.", 'Готово. Сообщения от Виталия будут приходить сюда, отвечать можно здесь же.'],
};

/**
 * One message to the bot. Returns what to answer the sender, what to tell the owner and the deal it concerns.
 *   /start owner-<code>   the owner's chat for CRM notices (the one-time code is shown in the CRM settings)
 *   /start c<id>-<sig>    a contact opened their personal link: the chat is bound to that contact
 *   anything else         goes to the feed of the sender's deal; an unknown sender becomes a new deal
 */
export function onTelegram(store: Store, m: TgMessage, sign: (client: number) => string): { reply?: string; alert?: string; lead?: number } {
  const t = (key: keyof typeof texts) => texts[key][m.lang?.startsWith('ru') ? 1 : 0];
  const start = /^\/start(?:\s+(\S+))?$/.exec(m.text.trim());
  const arg = start?.[1] ?? '';

  const code = store.kv('tg_code');
  if (code && arg === `owner-${code}`) {
    store.setKv('tg_owner', m.chat);
    store.setKv('tg_code', ''); // the link works once
    return { reply: 'Done: CRM alerts will come to this chat.' };
  }
  if (m.chat === store.kv('tg_owner')) return { reply: 'This is the CRM alerts chat. Reply to clients from the deal page.' };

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
    return { alert: `Telegram · ${m.name}: ${m.text}`, lead: known };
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
