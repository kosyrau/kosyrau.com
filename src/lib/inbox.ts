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
    return { reply: 'Готово: уведомления CRM будут приходить в этот чат.' };
  }
  if (m.chat === store.kv('tg_owner')) return { reply: 'Это чат уведомлений CRM. Клиентам отвечайте из карточки сделки.' };

  const [, id, sig] = /^c(\d+)-(\w+)$/.exec(arg) ?? [];
  if (id && sig === sign(Number(id)) && store.linkTg(Number(id), m.chat)) {
    const lead = store.dealOf('tg', m.chat);
    if (lead) store.say(lead, 'auto', 'Клиент подключил Telegram: теперь ему можно писать из сделки.');
    return { reply: t('linked'), alert: `${m.name} подключил Telegram`, lead };
  }
  if (start) return { reply: t('hello') };

  const known = store.dealOf('tg', m.chat);
  if (known) {
    store.say(known, 'tg_in', m.text);
    return { alert: `Telegram · ${m.name}: ${m.text}`, lead: known };
  }
  const lead = store.addLead({ name: m.name, message: m.text, source: 'telegram', tg: m.chat, lang: m.lang?.slice(0, 2) });
  return { reply: t('got'), alert: `Новая заявка из Telegram · ${m.name}: ${m.text}`, lead };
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

/** A letter from a known contact goes to the feed of their deal; other senders are not the CRM's business. Returns the deal. */
export function onMail(store: Store, m: { from: string; subject: string; text: string }) {
  const lead = store.dealOf('email', m.from);
  if (lead) store.say(lead, 'mail_in', reply(m.text), m.subject.slice(0, 300));
  return lead;
}
