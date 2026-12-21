// The one CRM store of the running server, plus what the pages and API routes share: labels, channels and automation.
import { createHmac, randomUUID } from 'node:crypto';
import { readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { gzipSync } from 'node:zlib';
import Anthropic from '@anthropic-ai/sdk';
import { ANTHROPIC_API_KEY, CRM_DB_PATH, LEAD_WEBHOOK_URL, TELEGRAM_BOT_TOKEN, MAIL_USER, MAIL_PASS, MAIL_FROM, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, IMAP_HOST } from 'astro:env/server';
import { createStore, day, isClosed, isDay, isTaskKind, isTime, CHAT, type Filter, type Lead, type Rule, type Task, type Field } from './db';
import { postWebhook, str } from './http';
import { sendMail, fetchMail, type MailCfg } from './mail';
import { onMail, onTelegram, onOwner, dealButtons, today, type Button } from './inbox';
import { bookingLink } from './cal';
import { dealToken } from './chat';
import { href, isLang } from '../i18n';
import { settings, MODELS } from './assistant';
import { knowledgeOf } from './ai';
import { brief, dealText, type Brief } from './brief';
import { site } from '../data/site';
import en from '../i18n/en.json';

export const store = createStore(CRM_DB_PATH);
/** the Cal.com event clients book: the one chosen in the AI Command Center, else the one in the site's code */
export const calLink = () => settings(store).cal || site.calLink;

export const sourceLabel: Record<string, string> = { form: 'Website form', payment: 'PayPal payment', manual: 'Added by hand', telegram: 'Telegram', chat: 'Website chat', cal: 'Cal.com booking' };
export const taskLabel: Record<Task['kind'], string> = { todo: 'To-do', call: 'Call', meet: 'Meeting', mail: 'Email' };
export const fieldLabel: Record<Field['kind'], string> = { text: 'Text', number: 'Number', date: 'Date', list: 'List' };
export const actionLabel: Record<Rule['action'], string> = {
  task: 'Create a task',
  mail: 'Send an email from a template',
  tg: 'Send a Telegram message from a template',
  tag: 'Add a tag',
  move: 'Move to a stage',
  hook: 'Call a webhook',
  alert: 'Alert me in Telegram',
};
/** stage key → its name, for a page that prints many */
export const stageNames = () => Object.fromEntries(store.stages().map((s) => [s.key, s.name]));
const names: Record<string, { name: string } | undefined> = { ...en.services.items, ...en.plans.items };
/** a one-off service or a subscription plan (a plan shows as “Subscription …”) */
export const serviceName = (id: string) => (Object.hasOwn(en.plans.items, id) ? `Subscription ${names[id]!.name}` : (names[id]?.name ?? id));
export const usd = new Intl.NumberFormat('en', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
/** whole days since a moment */
export const daysSince = (iso: string) => Math.max(0, Math.floor((Date.now() - Date.parse(iso)) / 86_400_000));
/** the middle value; null for an empty list */
export function median(list: number[]) {
  const s = list.toSorted((a, b) => a - b);
  return s.length ? (s[(s.length - 1) >> 1] + s[s.length >> 1]) / 2 : null;
}
/** the moment `days` ago as the store's `since`; '' (all time) for 0 */
export const since = (days: number) => (days > 0 ? new Date(Date.now() - days * 86_400_000).toISOString() : '');

/** a moment as the CRM prints it: 24 hours, on one line */
export const when = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
/** how long ago, for someone who waits: "12 min", "5 h", "3 d" */
export const ago = (iso: string) => {
  const min = Math.max(1, Math.round((Date.now() - Date.parse(iso)) / 60_000));
  return min < 60 ? `${min} min` : min < 48 * 60 ? `${Math.round(min / 60)} h` : `${Math.round(min / 1440)} d`;
};
/** What the open deals should bring: each stage's money times the share of closed deals from there that were won. */
export function forecast() {
  const names = stageNames();
  const board = store.stats();
  const rows = store.report().chances.map((c) => ({ ...c, name: names[c.stage], n: board.count[c.stage], sum: board.sum[c.stage], chance: c.closed ? c.won / c.closed : null, brings: c.closed ? (c.won / c.closed) * board.sum[c.stage] : 0 }));
  return { rows, open: rows.reduce((a, r) => a + r.sum, 0), expected: rows.reduce((a, r) => a + r.brings, 0) };
}

const shortDay = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short' });
/** How a task's due date reads on a card. A deal in work without a task is the thing to notice. */
export const due = (d: string | null, time = ''): { text: string; state: 'none' | 'late' | 'today' | 'later' } => {
  if (!d) return { text: 'No tasks', state: 'none' };
  const date = shortDay.format(new Date(`${d}T12:00`));
  const at = time && ` · ${time}`;
  if (d < day()) return { text: `Overdue · ${date}`, state: 'late' };
  if (d === day()) return { text: `Today${at}`, state: 'today' };
  return { text: `${d === day(1) ? 'Tomorrow' : date}${at}`, state: 'later' };
};

/** The deal filters of the board and the list, read from the page address. */
export function filterOf(p: URLSearchParams): Filter {
  const task = p.get('task');
  return {
    q: str(p.get('q'), 100) || undefined,
    source: str(p.get('source'), 40) || undefined,
    tag: str(p.get('tag'), 200) || undefined,
    task: task === 'none' || task === 'late' || task === 'today' ? task : undefined,
    since: since(Number(p.get('days')) || 0) || undefined,
    waiting: p.has('waiting') || undefined,
  };
}

/** The deal's own pay link: the client pays its budget at PayPal, in the language they wrote in (pages/[...lang]/pay). */
export const payLink = (l: Pick<Lead, 'id' | 'lang'>) => `${import.meta.env.SITE}${href(isLang(l.lang) ? l.lang : 'en', `/pay/${dealToken(store, l.id)}`)}`;

/** {name}, {company}, {service}, {amount}, {booking}, {pay} in a template → the deal's values */
export const fill = (text: string, l: Lead) =>
  text.replace(/\{(name|company|service|amount|booking|pay)\}/g, (_, k: string) =>
    k === 'service' ? serviceName(l.service) : k === 'amount' ? usd.format(l.amount) : k === 'booking' ? bookingLink(store, calLink(), l) : k === 'pay' ? payLink(l) : l[k as 'name' | 'company'],
  );

// ── channels ───────────────────────────────────────────────────────────────
const mail: MailCfg | undefined = MAIL_USER && MAIL_PASS ? { user: MAIL_USER, pass: MAIL_PASS, smtp: SMTP_HOST, port: SMTP_PORT, send: SMTP_USER && SMTP_PASS ? { user: SMTP_USER, pass: SMTP_PASS } : undefined, imap: IMAP_HOST, from: MAIL_FROM || `${site.name} <${MAIL_USER}>` } : undefined;
export const channels = { mail: !!mail, tg: !!TELEGRAM_BOT_TOKEN, hook: !!LEAD_WEBHOOK_URL, ai: !!ANTHROPIC_API_KEY };

/** A call to the bot's API; a form body carries a file. */
async function tg(method: string, body: object) {
  const file = body instanceof FormData;
  const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/${method}`, {
    method: 'POST',
    ...(file ? { body } : { headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }),
    signal: AbortSignal.timeout(file ? 60_000 : 10_000),
  });
  const data = (await res.json()) as { ok: boolean; result?: { username?: string }; description?: string };
  if (!data.ok) throw new Error(data.description ?? `Telegram ${res.status}`);
  return data.result;
}
const hmac = (what: string) => createHmac('sha256', TELEGRAM_BOT_TOKEN ?? '').update(what).digest('hex');
/** the header Telegram must send with every update: only Telegram and this server know it */
export const tgSecret = () => hmac('webhook');
const tgSign = (client: number) => hmac(`c${client}`).slice(0, 16);
/** A contact's personal link to the bot: opening it binds their chat to the contact. '' until the bot is connected. */
export const tgLink = (client: number) => (store.kv('tg_bot') ? `https://t.me/${store.kv('tg_bot')}?start=c${client}-${tgSign(client)}` : '');
/** The owner's one-time link that makes a chat the place for CRM notices. */
export function tgOwnerLink() {
  if (!store.kv('tg_code')) store.setKv('tg_code', randomUUID().replaceAll('-', ''));
  return `https://t.me/${store.kv('tg_bot')}?start=owner-${store.kv('tg_code')}`;
}
/** what the webhook asks Telegram for; a bot connected with less is connected again when the server starts */
const UPDATES = ['message', 'callback_query'];
/** Points the bot at this site: Telegram will POST every message and every button press to /api/tg. */
export async function tgConnect(origin: string) {
  const me = await tg('getMe', {});
  await tg('setWebhook', { url: `${origin}/api/tg`, secret_token: tgSecret(), allowed_updates: UPDATES });
  store.setKv('tg_bot', me?.username ?? '');
  store.setKv('tg_updates', UPDATES.join());
}
if (TELEGRAM_BOT_TOKEN && store.kv('tg_bot') && store.kv('tg_updates') !== UPDATES.join())
  tgConnect(import.meta.env.SITE).catch((err) => console.error('[telegram] webhook not updated:', String(err)));

/** Where Telegram delivers the bot's updates, and its last failure there: why nothing may be arriving. */
export async function tgDelivery() {
  try {
    const r = (await tg('getWebhookInfo', {})) as { url?: string; last_error_message?: string; last_error_date?: number };
    return { url: r.url ?? '', error: r.last_error_message ?? '', at: r.last_error_date ? new Date(r.last_error_date * 1000) : undefined };
  } catch (err) {
    return { url: '', error: `Telegram did not answer: ${err instanceof Error ? err.message : String(err)}`, at: undefined };
  }
}

/** Telegram's form of the buttons under a message */
const keyboard = (rows: Button[][]) =>
  rows.length ? { inline_keyboard: rows.map((r) => r.map((b) => ('url' in b ? { text: b.text, url: b.url } : { text: b.text, callback_data: b.data }))) } : undefined;

/**
 * A notice to the owner's Telegram chat, with a link into the CRM. One about a deal gets its buttons, and a reply to it
 * goes to the client. false when the bot or the chat is not set up, or Telegram refused.
 */
export async function alertOwner(text: string, path = '', buttons?: Button[][]) {
  const chat = store.kv('tg_owner');
  if (!TELEGRAM_BOT_TOKEN || !chat) return false;
  const deal = Number(/^\/crm\/lead\/(\d+)$/.exec(path)?.[1]);
  try {
    await tg('sendMessage', {
      chat_id: chat,
      text: `${text.slice(0, 3500)}${deal ? '\n↩ Reply to this message to write to the client.' : ''}${path && `\n${import.meta.env.SITE}${path}`}`,
      link_preview_options: { is_disabled: true },
      reply_markup: keyboard(buttons ?? (deal ? dealButtons(store, deal, import.meta.env.SITE) : [])),
    });
    return true;
  } catch (err) {
    console.error('[telegram] notice not sent:', String(err));
    return false;
  }
}

/** A letter to the deal's contact, kept in the feed; `auto` when a rule sent it. Throws with a reason the owner can read. */
export async function mailTo(l: Lead, subject: string, text: string, auto = false) {
  if (!mail) throw new Error('email is not connected');
  if (!l.email || l.email.endsWith('.invalid')) throw new Error('the contact has no email');
  await sendMail(mail, l.email, subject, text);
  store.say(l.id, 'mail_out', text, subject, auto);
}
/** A Telegram message to the deal's contact, kept in the feed. */
export async function tgTo(l: Lead, text: string, auto = false) {
  if (!TELEGRAM_BOT_TOKEN) throw new Error('the Telegram bot is not connected');
  if (!l.tg) throw new Error('the client has not messaged the bot yet');
  await tg('sendMessage', { chat_id: l.tg, text });
  store.say(l.id, 'tg_out', text, '', auto);
}

type TgButton = { text: string; url?: string; callback_data?: string };
type TgUpdate = {
  message?: {
    chat?: { id: number; type: string };
    from?: { first_name?: string; last_name?: string; username?: string; language_code?: string };
    text?: string;
    caption?: string;
    reply_to_message?: { text?: string; caption?: string };
  };
  callback_query?: { id: string; data?: string; message?: { message_id: number; chat: { id: number }; text?: string; reply_markup?: { inline_keyboard: TgButton[][] } } };
};

/** What the owner writes in the alerts chat: a reply to an alert goes to that client, commands answer there. */
async function ownerSays(chat: string, text: string, to?: { text?: string; caption?: string }) {
  const r = onOwner(store, { text, replyTo: to && (to.text ?? to.caption ?? '') }, import.meta.env.SITE);
  let reply = r.reply;
  if (r.send) {
    const l = store.lead(r.send.lead)!;
    try {
      if (r.send.via === 'tg') await tgTo(l, r.send.text);
      else await mailTo(l, r.send.subject, r.send.text);
      reply = `Sent to ${l.name} by ${r.send.via === 'tg' ? 'Telegram' : 'email'}.`;
    } catch (err) {
      reply = `Not sent: ${err instanceof Error ? err.message : String(err)}`;
    }
  }
  await tg('sendMessage', { chat_id: chat, text: reply.slice(0, 4096), link_preview_options: { is_disabled: true }, reply_markup: keyboard(r.buttons ?? []) });
}

/** A press on a button in the alerts chat (dealButtons, today): the action, a short answer, and the message keeps a line of it. */
async function ownerPressed(q: NonNullable<TgUpdate['callback_query']>) {
  const msg = q.message;
  // buttons live only in the owner's chat: a press from anywhere else does nothing
  if (!msg || String(msg.chat.id) !== store.kv('tg_owner')) return;
  const [kind, a, b] = (q.data ?? '').split(':');
  const l = store.lead(Number(a));
  let done = '';
  let no = 'Nothing to do';
  // a move only while it is still the deal's next step: an old alert must not reopen a deal closed since
  const next = l && dealButtons(store, l.id, '').flat().some((x) => 'data' in x && x.data === q.data);
  if (kind === 'mv' && l && !next) no = `${l.name} is no longer at that stage: open the deal`;
  else if (kind === 'mv' && l) {
    await move(l.id, b);
    done = `${l.name}: moved to ${stageNames()[b]}`;
  } else if (kind === 'tk' && l) {
    store.addTask(l.id, 'Follow up', day(1));
    done = `${l.name}: task for tomorrow`;
  } else if (kind === 'dn') {
    store.doneTask(Number(a));
    done = 'Task done';
  }
  await tg('answerCallbackQuery', { callback_query_id: q.id, text: done || no });
  if (!done) return;
  // the pressed button goes, the others stay
  const rows = (msg.reply_markup?.inline_keyboard ?? []).map((r) => r.filter((x) => x.callback_data !== q.data)).filter((r) => r.length);
  await tg('editMessageText', {
    chat_id: msg.chat.id,
    message_id: msg.message_id,
    text: `${msg.text ?? ''}\n✓ ${done}`.slice(0, 4096),
    link_preview_options: { is_disabled: true },
    reply_markup: rows.length ? { inline_keyboard: rows } : undefined,
  });
}

/** One update from Telegram's webhook: a client's message into their deal's feed, or the owner's message or button press. */
export async function telegramUpdate(u: TgUpdate) {
  if (u.callback_query) return ownerPressed(u.callback_query);
  const m = u.message;
  if (!m?.chat || m.chat.type !== 'private') return;
  const text = m.text ?? m.caption;
  const owner = store.kv('tg_owner');
  if (owner && String(m.chat.id) === owner) return ownerSays(owner, text ?? '', m.reply_to_message);
  const lang = m.from?.language_code;
  const name = [m.from?.first_name, m.from?.last_name].filter(Boolean).join(' ') || m.from?.username || 'Telegram';
  const r = onTelegram(store, { chat: String(m.chat.id), name, lang, text: text ?? '[a file without text: the bot did not save it]' }, tgSign);
  // the bot keeps text only: a file must not vanish silently
  const reply = text === undefined && r.lead ? (lang?.startsWith('ru') ? 'Здесь я читаю только текст. Файл, пожалуйста, пришлите письмом.' : 'I can only read text here. Please send the file by email.') : r.reply;
  // first what must happen even if the answer to the sender fails
  if (r.wrote && r.lead) void fire(r.lead, 'reply');
  else void runRules();
  if (r.alert) void alertOwner(r.alert, r.lead ? `/crm/lead/${r.lead}` : '');
  if (reply) await tg('sendMessage', { chat_id: m.chat.id, text: reply });
}

// ── automation ─────────────────────────────────────────────────────────────
/** Optional outgoing hook (Zapier / Make / n8n): new request, payment, deal won → e.g. invite the client to Kitchen.co. */
export const notify = (payload: Record<string, unknown>) => {
  if (LEAD_WEBHOOK_URL) postWebhook(LEAD_WEBHOOK_URL, payload).then((ok) => ok || console.error('[webhook] not delivered:', payload.type));
};

/** what a rule does outside the CRM; the returned line goes to the deal's feed */
async function send(r: Rule, l: Lead) {
  if (r.action === 'mail' || r.action === 'tg') {
    const t = store.templates().find((x) => x.id === Number(r.arg));
    if (!t) throw new Error('the template was deleted');
    if (r.action === 'mail') await mailTo(l, fill(t.subject, l), fill(t.body, l), true);
    else await tgTo(l, fill(t.body, l), true);
    return `Automation: sent template “${t.name}”`;
  }
  if (r.action === 'hook') {
    const { id, name, email, phone, company, service, status, amount, tags } = l;
    if (!(await postWebhook(r.arg, { type: 'rule', id, name, email, phone, company, service, status, amount, tags }))) throw new Error('the webhook did not respond');
    return 'Automation: webhook called';
  }
  if (!(await alertOwner(`${fill(r.arg, l)} · ${l.name}`, `/crm/lead/${l.id}`))) throw new Error('the alerts chat is not connected');
  return 'Automation: alert sent';
}
/** Runs the rules that are due. Never throws: a visitor's form must not fail because a letter did not go out. */
export const runRules = () => store.runRules(send).catch((err) => console.error('[rules]', String(err)));
/** The rules an event starts for a deal (the client wrote, a call was booked), then whatever a move made due. Never throws. */
export const fire = (id: number, event: Rule['event']) =>
  store.fire(id, event, send).then(runRules, (err) => console.error('[rules]', String(err)));

/**
 * What the buttons of a task row do (components/crm/TaskRow.astro), on the Desk, the task list and the deal page.
 * Returns the page's note about it (Crm.astro), or undefined when the form was not a task's.
 */
export function onTask(f: FormData) {
  const act = f.get('do');
  const id = Number(f.get('task'));
  if (act === 'done') return store.doneTask(id, str(f.get('result'), 300)), `done&task=${id}`;
  if (act === 'undone') return store.reopenTask(id), 'undone';
  if (act === 'snooze') return store.snoozeTask(id, day(Math.min(365, Math.max(1, Number(f.get('days')) || 1)))), 'snoozed';
  if (act === 'task-del') return store.deleteTask(id), 'task-del';
  if (act !== 'task-save') return;
  const [text, due, kind, time] = [str(f.get('text'), 300), f.get('due'), f.get('kind'), f.get('time')];
  if (text && isDay(due)) store.editTask(id, { text, due, time: isTime(time) ? time : '', kind: isTaskKind(kind) ? kind : 'todo' });
  return 'saved';
}

/** Moves a deal to a stage and runs that stage's rules; a won deal lets the outgoing hook invite the client to Kitchen.co. */
export async function move(id: number, status: string, reason = '') {
  if (!store.move(id, status, reason)) return;
  const l = store.lead(id)!;
  if (status === 'won') notify({ type: 'client_won', name: l.name, email: l.email, company: l.company, service: l.service });
  await runRules();
}

// ── AI ─────────────────────────────────────────────────────────────────────
export const heatLabel: Record<Brief['hot'], string> = { hot: 'Hot', warm: 'Warm', cold: 'Cold' };

/** The AI reads the deal on the model set in the AI Center and keeps its brief on the deal. Throws with a reason the owner can read. */
export async function readDeal(id: number) {
  if (!ANTHROPIC_API_KEY) throw new Error('the Anthropic API key is not set');
  const l = store.lead(id);
  if (!l) throw new Error('the deal was deleted');
  const set = settings(store);
  const r = await brief(new Anthropic({ apiKey: ANTHROPIC_API_KEY }), {
    model: set.model,
    effort: set.effort,
    fallback: MODELS.find((m) => m.id === set.model)?.fallback !== false,
    knowledge: knowledgeOf(new Set(set.hidden)),
    deal: dealText(l, store.events(id), { stage: stageNames()[l.status] ?? l.status, service: serviceName(l.service) }),
  });
  const b: Brief = { at: new Date().toISOString(), ...r };
  store.setAi(id, JSON.stringify(b));
  return b;
}

/**
 * A deal that came from outside the CRM (site form, payment): the first stage's rules run and the owner hears about it,
 * with the AI's read when it comes within 25 seconds (a slower one still lands on the deal).
 */
export function arrived(id: number, what: string) {
  const l = store.lead(id)!;
  // a website chat without a contact is not a request yet: it waits in the chats list, and the owner hears when it gets a contact
  if (l.status === CHAT) return;
  void runRules();
  void (async () => {
    // a paid order arrives won: nothing left to read
    const ai = channels.ai && !isClosed(l.status) ? await Promise.race([readDeal(id).catch((err) => void console.error('[ai] deal not read:', String(err))), wait(25_000, undefined, { ref: false })]) : undefined;
    const read = ai ? `\nAI: ${heatLabel[ai.hot]}. ${ai.why}\nNext: ${ai.next}` : '';
    await alertOwner(`${what} · ${[l.name, l.company].filter(Boolean).join(', ')}${read}${l.message && `\n${l.message}`}`, `/crm/lead/${id}`);
  })();
}

async function pullMail() {
  if (!mail) return;
  try {
    const { cursor, letters } = await fetchMail(mail, store.kv('imap'), (from) => !!store.dealOf('email', from));
    for (const m of letters) {
      const lead = onMail(store, m);
      if (!lead) continue;
      void fire(lead, 'reply');
      void alertOwner(`Email · ${store.lead(lead)!.name}: ${m.subject}`, `/crm/lead/${lead}`);
    }
    store.setKv('imap', cursor);
  } catch (err) {
    console.error('[mail] inbox not read:', String(err));
  }
}
/** once a day after 9:00: the day's tasks with their Done buttons, and who waits for an answer */
function digest() {
  const date = day();
  if (new Date().getHours() < 9 || store.kv('digest') === date) return;
  store.setKv('digest', date);
  const t = today(store, import.meta.env.SITE);
  if (!t.empty) void alertOwner(t.text, '', t.buttons);
}

/** An hour after a buyer went to PayPal and has not paid: the owner hears about it once, while a letter can still bring them back. */
function checkouts() {
  for (const l of store.leads({ source: 'payment', waiting: true })) {
    const key = `left:${l.id}`;
    if (l.waiting_at !== l.created_at || Date.now() - Date.parse(l.created_at) < 3_600_000 || store.kv(key)) continue;
    store.setKv(key, '1');
    // a deal from before this check existed is old news
    if (daysSince(l.created_at) < 2) void alertOwner(`Went to pay ${usd.format(l.amount)} and did not finish · ${l.name}: ${serviceName(l.service)}`, `/crm/lead/${l.id}`);
  }
}

/** The client opened their pay page: a line in the feed and an alert, at most twice a day. */
export function payOpened(id: number) {
  const key = `opened:${id}`;
  if (Date.now() - Date.parse(store.kv(key) ?? '0') < 43_200_000) return;
  store.setKv(key, new Date().toISOString());
  store.say(id, 'auto', 'The client opened the payment page');
  void alertOwner(`Opened the payment page · ${store.lead(id)!.name}`, `/crm/lead/${id}`);
}

/**
 * once a night after 3:00: a copy of the whole database, gzipped, to the alerts chat. The way back if the server's disk is lost;
 * it holds every contact and letter, so it goes only to the owner's own chat.
 */
async function backup() {
  const date = day();
  const chat = store.kv('tg_owner');
  if (new Date().getHours() < 3 || !TELEGRAM_BOT_TOKEN || !chat || store.kv('backup') === date) return;
  // one try a night: a failure is reported, not repeated every ten minutes
  store.setKv('backup', date);
  const file = join(tmpdir(), `crm-${randomUUID()}.db`);
  try {
    store.backup(file);
    const form = new FormData();
    form.set('chat_id', chat);
    form.set('caption', `CRM backup · ${date}. To restore: stop the app, unzip this file to ${CRM_DB_PATH} and delete the -wal and -shm files next to it.`);
    // shortcut: a bot can send files up to 50 MB; move the copy to object storage once the zipped database nears that
    form.set('document', new Blob([gzipSync(readFileSync(file))]), `crm-${date}.db.gz`);
    await tg('sendDocument', form);
  } catch (err) {
    console.error('[backup]', String(err));
    void alertOwner(`CRM backup failed: ${err instanceof Error ? err.message : String(err)}`);
  } finally {
    rmSync(file, { force: true });
  }
}

// The timers start when this module loads: on the first server-rendered request, which scripts/start.mjs makes
// (/api/health) as soon as the server is up.
const g = globalThis as { crmTimers?: NodeJS.Timeout[] };
g.crmTimers?.forEach(clearInterval); // dev: a reloaded module must not leave the old timers running
g.crmTimers = [setInterval(() => (void runRules(), checkouts(), digest(), void backup()), 600_000), setInterval(pullMail, 120_000)];
g.crmTimers.forEach((t) => t.unref());
