// CRM storage in one SQLite file (built into Node, no dependency): contacts, deals, each deal's feed and tasks, the money,
// and the owner's setup — pipeline stages, custom fields, message templates and automation rules.
import { DatabaseSync } from 'node:sqlite';
import { existsSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

/** The two closing stages are fixed; the stages before them are the owner's. */
export const isClosed = (s: string) => s === 'won' || s === 'lost';
const oneOf = <T extends string>(list: readonly T[]) => (v: unknown): v is T => list.includes(v as T);
export const TASK_KINDS = ['todo', 'call', 'meet', 'mail'] as const;
export const FIELD_KINDS = ['text', 'number', 'date', 'list'] as const;
export const ACTIONS = ['task', 'mail', 'tg', 'tag', 'move', 'hook', 'alert'] as const;
/** what starts a rule besides time in a stage: the client wrote (email, Telegram), a call was booked (Cal.com) */
export const EVENTS = ['reply', 'booked'] as const;
export const isTaskKind = oneOf(TASK_KINDS);
export const isFieldKind = oneOf(FIELD_KINDS);
export const isAction = oneOf(ACTIONS);
export const isEvent = oneOf(EVENTS);

export type Stage = { key: string; name: string; pos: number };
export type Lead = {
  id: number; client_id: number; created_at: string; updated_at: string; closed_at: string | null;
  source: string; service: string; lang: string; message: string;
  /** where the visitor first came from ("google.com", "linkedin · launch", "direct") and the first page they opened; '' when not known */
  origin: string; landing: string;
  /** the AI's last read of the deal (brief.ts) as JSON; '' until asked */
  ai: string;
  status: string; amount: number; tags: string; lost_reason: string;
  /** custom field values as JSON: { [field id]: value } */
  extra: string;
  /** since when the client has been waiting for the owner's answer; null when nobody waits */
  waiting_at: string | null;
  /** what the client gets for the budget, in the owner's words: shown on their pay page */
  offer: string;
  name: string; email: string | null; phone: string; company: string;
  /** the contact's Telegram chat, null until they write to the bot */
  tg: string | null;
  /** due date of the nearest open task, null when the deal has none */
  next_due: string | null;
  /** what that task is */
  next_task: string | null;
  /** when the deal entered its current stage */
  stage_at: string;
  /** cents received for the deal, refunds taken off */
  paid: number;
};
/** A website chat whose visitor has left no contact yet: its deal waits outside the pipeline in this status, which is not a stage. */
export const CHAT = 'chat';
export type Client = { id: number; name: string; email: string | null; phone: string; company: string; tg: string | null; /** legal name, address, tax number: the "Bill to" of an invoice */ billing: string; created_at: string; leads: number; paid: number; owed: number; last_at: string };
/** chat_in is the visitor's line in the site's AI chat, chat_bot the consultant's answer; call_out is a call or an answer given outside the CRM */
export type EventKind = 'created' | 'note' | 'status' | 'task' | 'mail_out' | 'mail_in' | 'tg_out' | 'tg_in' | 'call_out' | 'chat_in' | 'chat_bot' | 'auto';
export type Event = { id: number; lead_id: number; at: string; kind: EventKind; subject: string; text: string };
/** lead_id is null for the owner's own task, one about no deal */
export type Task = { id: number; lead_id: number | null; due: string; time: string; kind: (typeof TASK_KINDS)[number]; text: string; done_at: string | null; name: string; company: string };
/**
 * One line of the money: `in` from a client, `out` a cost. Whole cents, never a fraction. An `in` line without `paid` is money expected
 * by `due`. `who` keeps the name as it was, so the line outlives the deal it came from.
 */
export type Money = {
  id: number; lead_id: number | null; dir: 'in' | 'out'; who: string; what: string; cat: string; cents: number;
  /** what the payment system kept of it */
  fee: number;
  due: string; paid: string | null; method: string;
  /** PayPal's own number of the payment: one payment is one line, however many times PayPal's page is reloaded */
  ref: string | null; /** its number; two lines share one when a client paid an invoice in parts */ invoice: string | null; /** the day the invoice got its number: the date printed on it */ invoiced: string | null; created_at: string;
  /** of the deal, when there is one */
  name: string; company: string; service: string; status: string | null;
};
export type NewMoney = Pick<Money, 'dir' | 'cents' | 'due'> & Partial<Pick<Money, 'lead_id' | 'who' | 'what' | 'cat' | 'fee' | 'paid' | 'method' | 'ref' | 'invoice' | 'invoiced'>>;
/** the cost that gives a client their money back: it lowers what the deal has paid */
export const REFUND = 'Refund';
export type Field = { id: number; name: string; kind: (typeof FIELD_KINDS)[number]; options: string };
export type Template = { id: number; name: string; subject: string; body: string };
/**
 * In `stage`, after `days` without activity (0 = on entry), or when `event` happens there, do `action` with `arg`;
 * `due` is the new task's deadline in days.
 */
export type Rule = { id: number; stage: string; days: number; event: '' | (typeof EVENTS)[number]; action: (typeof ACTIONS)[number]; arg: string; due: number; /** 1 while the owner has paused it */ off: number };
export type Filter = { status?: string; client?: number; q?: string; source?: string; tag?: string; task?: 'none' | 'late' | 'today'; since?: string; waiting?: boolean };
export type Store = ReturnType<typeof createStore>;

/** Local calendar date as YYYY-MM-DD; the server's TZ variable decides what "today" is. */
export const day = (offset = 0, from = new Date()) => {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
export const isDay = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));
export const isTime = (v: unknown): v is string => typeof v === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(v);
export const tagsOf = (tags: string) => tags.split(',').map((t) => t.trim()).filter(Boolean);

// Each entry runs once, in order; PRAGMA user_version counts the ones applied. Never edit a released entry: add the next one.
const MIGRATIONS = [
  // 1: the first release (IF NOT EXISTS: its databases were created before versions were counted)
  `CREATE TABLE IF NOT EXISTS clients (
     id INTEGER PRIMARY KEY, email TEXT UNIQUE, name TEXT NOT NULL, phone TEXT NOT NULL DEFAULT '', company TEXT NOT NULL DEFAULT '',
     created_at TEXT NOT NULL
   );
   CREATE TABLE IF NOT EXISTS leads (
     id INTEGER PRIMARY KEY, client_id INTEGER NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
     created_at TEXT NOT NULL, updated_at TEXT NOT NULL, closed_at TEXT,
     source TEXT NOT NULL, service TEXT NOT NULL DEFAULT '', lang TEXT NOT NULL DEFAULT '',
     message TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'new', amount REAL NOT NULL DEFAULT 0, tags TEXT NOT NULL DEFAULT ''
   );
   CREATE INDEX IF NOT EXISTS leads_status ON leads(status, created_at);
   CREATE TABLE IF NOT EXISTS events (
     id INTEGER PRIMARY KEY, lead_id INTEGER NOT NULL REFERENCES leads(id) ON DELETE CASCADE, at TEXT NOT NULL, kind TEXT NOT NULL, text TEXT NOT NULL DEFAULT ''
   );
   CREATE INDEX IF NOT EXISTS events_lead ON events(lead_id, id);
   CREATE TABLE IF NOT EXISTS tasks (
     id INTEGER PRIMARY KEY, lead_id INTEGER NOT NULL REFERENCES leads(id) ON DELETE CASCADE, due TEXT NOT NULL, text TEXT NOT NULL, done_at TEXT
   );
   CREATE INDEX IF NOT EXISTS tasks_open ON tasks(done_at, due);
   CREATE TABLE IF NOT EXISTS stage_tasks (status TEXT PRIMARY KEY, text TEXT NOT NULL, days INTEGER NOT NULL);
   INSERT OR IGNORE INTO stage_tasks VALUES ('new', 'Связаться с клиентом', 1), ('contacted', 'Отправить предложение', 2), ('proposal', 'Напомнить о предложении', 3)`,
  // 2: the owner's stages and fields, messages in the feed, templates, rules instead of one task per stage, stage history
  `CREATE TABLE stages (key TEXT PRIMARY KEY, name TEXT NOT NULL, pos INTEGER NOT NULL);
   INSERT INTO stages VALUES ('new', 'Новая заявка', 1), ('contacted', 'В работе', 2), ('proposal', 'Предложение', 3), ('won', 'Сделка', 1000), ('lost', 'Отказ', 1001);
   ALTER TABLE leads ADD COLUMN lost_reason TEXT NOT NULL DEFAULT '';
   ALTER TABLE leads ADD COLUMN extra TEXT NOT NULL DEFAULT '{}';
   ALTER TABLE leads ADD COLUMN unread INTEGER NOT NULL DEFAULT 0;
   ALTER TABLE clients ADD COLUMN tg TEXT;
   CREATE UNIQUE INDEX clients_tg ON clients(tg) WHERE tg IS NOT NULL;
   ALTER TABLE events ADD COLUMN subject TEXT NOT NULL DEFAULT '';
   ALTER TABLE tasks ADD COLUMN kind TEXT NOT NULL DEFAULT 'todo';
   ALTER TABLE tasks ADD COLUMN time TEXT NOT NULL DEFAULT '';
   CREATE TABLE fields (id INTEGER PRIMARY KEY, name TEXT NOT NULL, kind TEXT NOT NULL, options TEXT NOT NULL DEFAULT '');
   CREATE TABLE templates (id INTEGER PRIMARY KEY, name TEXT NOT NULL, subject TEXT NOT NULL DEFAULT '', body TEXT NOT NULL);
   CREATE TABLE stage_log (id INTEGER PRIMARY KEY, lead_id INTEGER NOT NULL REFERENCES leads(id) ON DELETE CASCADE, stage TEXT NOT NULL, at TEXT NOT NULL, left_at TEXT);
   CREATE INDEX stage_log_lead ON stage_log(lead_id, left_at);
   INSERT INTO stage_log (lead_id, stage, at) SELECT id, status, updated_at FROM leads;
   CREATE TABLE rules (id INTEGER PRIMARY KEY, stage TEXT NOT NULL, days INTEGER NOT NULL DEFAULT 0, action TEXT NOT NULL, arg TEXT NOT NULL DEFAULT '', due INTEGER NOT NULL DEFAULT 1);
   INSERT INTO rules (stage, action, arg, due) SELECT status, 'task', text, days FROM stage_tasks WHERE text != '';
   DROP TABLE stage_tasks;
   CREATE TABLE rule_runs (rule_id INTEGER NOT NULL REFERENCES rules(id) ON DELETE CASCADE, log_id INTEGER NOT NULL REFERENCES stage_log(id) ON DELETE CASCADE, PRIMARY KEY (rule_id, log_id));
   INSERT INTO rule_runs SELECT r.id, g.id FROM rules r JOIN stage_log g ON g.stage = r.stage;
   CREATE TABLE kv (k TEXT PRIMARY KEY, v TEXT NOT NULL)`,
  // 3: the CRM in English. Only the texts the CRM wrote itself change; a name or text the owner typed stays as it is.
  `UPDATE stages SET name = CASE key WHEN 'new' THEN 'New request' WHEN 'contacted' THEN 'In progress' WHEN 'proposal' THEN 'Proposal' WHEN 'won' THEN 'Won' WHEN 'lost' THEN 'Lost' END
     WHERE (key, name) IN (VALUES ('new', 'Новая заявка'), ('contacted', 'В работе'), ('proposal', 'Предложение'), ('won', 'Сделка'), ('lost', 'Отказ'));
   ${[['Связаться с клиентом', 'Contact the client'], ['Отправить предложение', 'Send a proposal'], ['Напомнить о предложении', 'Follow up on the proposal']]
     .map(([ru, en]) => `UPDATE rules SET arg = '${en}' WHERE action = 'task' AND arg = '${ru}'; UPDATE tasks SET text = '${en}' WHERE text = '${ru}';`).join('\n   ')}
   UPDATE clients SET name = 'Chat visitor' WHERE name = 'Посетитель чата';
   ${[['Новая заявка', 'New request'], ['В работе', 'In progress'], ['Предложение', 'Proposal'], ['Сделка', 'Won'], ['Отказ', 'Lost']]
     // a stage move reads "from → to" or "from → to · reason": only whole default names change
     .map(([ru, en]) => `UPDATE events SET text = '${en}' || substr(text, ${ru.length + 1}) WHERE kind = 'status' AND substr(text, 1, ${ru.length + 3}) = '${ru} → ';
   UPDATE events SET text = substr(text, 1, length(text) - ${ru.length}) || '${en}' WHERE kind = 'status' AND instr(text, ' · ') = 0 AND substr(text, -${ru.length + 3}) = ' → ${ru}';
   UPDATE events SET text = substr(text, 1, instr(text, ' → ${ru} · ') - 1) || ' → ${en}' || substr(text, instr(text, ' · '))
     WHERE kind = 'status' AND instr(text, ' → ${ru} · ') > 0 AND instr(text, ' → ${ru} · ') + ${ru.length + 3} = instr(text, ' · ');`).join('\n   ')}
   ${[
     ['auto', 'Диалог с AI-консультантом · страница ', 'Conversation with the AI consultant · page '],
     ['auto', 'Автоматизация: вызван вебхук', 'Automation: webhook called'],
     ['auto', 'Автоматизация: уведомление отправлено', 'Automation: alert sent'],
     ['auto', 'Правило не выполнено: ', 'Rule failed: '],
     ['auto', 'Клиент подключил Telegram: теперь ему можно писать из сделки.', 'The client connected Telegram: you can now message them from the deal.'],
     ['chat_in', 'Форма в чате · ', 'Form in chat · '],
   ].map(([kind, ru, en]) => `UPDATE events SET text = '${en}' || substr(text, ${ru.length + 1}) WHERE kind = '${kind}' AND substr(text, 1, ${ru.length}) = '${ru}';`).join('\n   ')}
   UPDATE events SET text = 'Automation: sent template “' || substr(text, 34, length(text) - 34) || '”' WHERE kind = 'auto' AND text LIKE 'Автоматизация: отправлен шаблон «%»'`,
  // 4: website chats without a contact leave the first stage for the chats list; the tasks the rules gave them close, a task added by hand stays
  `UPDATE leads SET status = '${CHAT}' WHERE source = 'chat' AND status = (SELECT key FROM stages ORDER BY pos LIMIT 1)
     AND client_id IN (SELECT id FROM clients WHERE email IS NULL AND tg IS NULL AND phone = '');
   UPDATE stage_log SET stage = '${CHAT}' WHERE left_at IS NULL AND lead_id IN (SELECT id FROM leads WHERE status = '${CHAT}');
   UPDATE tasks SET done_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE done_at IS NULL AND lead_id IN (SELECT id FROM leads WHERE status = '${CHAT}')
     AND text IN (SELECT arg FROM rules WHERE action = 'task')`,
  // 5: where a deal's visitor came from
  `ALTER TABLE leads ADD COLUMN origin TEXT NOT NULL DEFAULT '';
   ALTER TABLE leads ADD COLUMN landing TEXT NOT NULL DEFAULT ''`,
  // 6: rules started by an event, and the AI's read of a deal
  `ALTER TABLE rules ADD COLUMN event TEXT NOT NULL DEFAULT '';
   ALTER TABLE leads ADD COLUMN ai TEXT NOT NULL DEFAULT ''`,
  // 7: who waits for an answer (it replaces unread, which opening the deal cleared; that column stays, so the release before this one
  // still runs on the file), what the client gets on the pay page, paused rules
  `ALTER TABLE leads ADD COLUMN waiting_at TEXT;
   ALTER TABLE leads ADD COLUMN offer TEXT NOT NULL DEFAULT '';
   ALTER TABLE rules ADD COLUMN off INTEGER NOT NULL DEFAULT 0;
   UPDATE leads SET waiting_at = COALESCE((SELECT MAX(at) FROM events e WHERE e.lead_id = leads.id AND e.kind IN ('mail_in', 'tg_in', 'chat_in')), updated_at) WHERE unread = 1 AND status != '${CHAT}';
   UPDATE leads SET waiting_at = created_at WHERE waiting_at IS NULL AND source IN ('form', 'chat', 'telegram', 'payment') AND status = (SELECT key FROM stages ORDER BY pos LIMIT 1)
     AND NOT EXISTS (SELECT 1 FROM events e WHERE e.lead_id = leads.id AND e.kind IN ('mail_out', 'tg_out'))
     AND NOT EXISTS (SELECT 1 FROM tasks t WHERE t.lead_id = leads.id AND t.kind = 'call')`,
  // 8: money received, expected and spent, line by line (till now a won deal's budget was taken for its payment, so each becomes one);
  // tasks without a deal; what an invoice says about the client; the same task a rule gave a deal twice goes
  `CREATE TABLE money (
     id INTEGER PRIMARY KEY, lead_id INTEGER REFERENCES leads(id) ON DELETE SET NULL, dir TEXT NOT NULL, who TEXT NOT NULL DEFAULT '', what TEXT NOT NULL DEFAULT '',
     cat TEXT NOT NULL DEFAULT '', cents INTEGER NOT NULL, fee INTEGER NOT NULL DEFAULT 0, due TEXT NOT NULL, paid TEXT, method TEXT NOT NULL DEFAULT '',
     ref TEXT UNIQUE, invoice TEXT, invoiced TEXT, created_at TEXT NOT NULL
   );
   CREATE INDEX money_lead ON money(lead_id);
   CREATE INDEX money_paid ON money(paid);
   CREATE INDEX money_invoice ON money(invoice);
   INSERT INTO money (lead_id, dir, who, what, cents, due, paid, method, created_at)
     SELECT l.id, 'in', c.name, 'Payment', COALESCE(k.v + 0, ROUND(l.amount * 100)), substr(COALESCE(l.closed_at, l.updated_at), 1, 10), substr(COALESCE(l.closed_at, l.updated_at), 1, 10),
       CASE WHEN k.v IS NOT NULL OR l.source = 'payment' THEN 'PayPal' ELSE '' END, COALESCE(l.closed_at, l.updated_at)
     FROM leads l JOIN clients c ON c.id = l.client_id LEFT JOIN kv k ON k.k = 'paid:' || l.id WHERE k.v IS NOT NULL OR (l.status = 'won' AND l.amount > 0);
   ALTER TABLE clients ADD COLUMN billing TEXT NOT NULL DEFAULT '';
   DELETE FROM tasks WHERE done_at IS NULL AND text IN (SELECT arg FROM rules WHERE action = 'task')
     AND EXISTS (SELECT 1 FROM tasks t WHERE t.lead_id = tasks.lead_id AND t.text = tasks.text AND t.done_at IS NULL AND t.id < tasks.id);
   CREATE TABLE tasks_new (
     id INTEGER PRIMARY KEY, lead_id INTEGER REFERENCES leads(id) ON DELETE CASCADE, due TEXT NOT NULL, text TEXT NOT NULL, done_at TEXT,
     kind TEXT NOT NULL DEFAULT 'todo', time TEXT NOT NULL DEFAULT ''
   );
   INSERT INTO tasks_new SELECT id, lead_id, due, text, done_at, kind, time FROM tasks;
   DROP TABLE tasks;
   ALTER TABLE tasks_new RENAME TO tasks;
   CREATE INDEX tasks_open ON tasks(done_at, due)`,
];
/** a deal the client started by writing: they wait for an answer from its first minute (a payment: until the money comes) */
const ASKS = ['form', 'chat', 'telegram', 'payment'];
/** a buyer who went to PayPal and did not finish: waits for no letter, but nobody is closer to paying */
export const leftCheckout = (l: Pick<Lead, 'source' | 'waiting_at' | 'created_at'>) => l.source === 'payment' && l.waiting_at === l.created_at;
/** the same in SQL, turned around: someone waits for the owner's answer */
const WAITS = `l.waiting_at IS NOT NULL AND NOT (l.source = 'payment' AND l.waiting_at = l.created_at)`;
/** a cost goes by whom it was paid to; a payment and a refund by the client */
const COST = `m.dir = 'out' AND m.cat != '${REFUND}'`;
/** cents a deal has brought, refunds taken off */
const PAID = `COALESCE((SELECT SUM(CASE WHEN m.dir = 'in' THEN m.cents WHEN m.cat = '${REFUND}' THEN -m.cents ELSE 0 END) FROM money m WHERE m.lead_id = l.id AND m.paid IS NOT NULL), 0)`;
/**
 * An expected line the client really owes: the deal is agreed, or an invoice is out, or there is no deal to wait for.
 * A plan written before the client said yes is not a debt yet, and a lost deal owes nothing.
 */
const OWED = `m.dir = 'in' AND m.paid IS NULL AND COALESCE(l.status, 'won') != 'lost' AND (COALESCE(l.status, 'won') = 'won' OR m.invoice IS NOT NULL)`;

export function createStore(path: string) {
  if (path !== ':memory:') mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON');
  const version = (db.prepare('PRAGMA user_version').get() as { user_version: number }).user_version;
  // the way back if an upgrade goes wrong: the data as it was, kept next to the file before the schema changes
  const backup = `${path}.v${version}.bak`;
  if (version < MIGRATIONS.length && path !== ':memory:' && !existsSync(backup) && db.prepare('SELECT 1 FROM sqlite_master LIMIT 1').get())
    db.exec(`VACUUM INTO '${backup.replaceAll("'", "''")}'`);
  MIGRATIONS.slice(version).forEach((sql, i) => {
    db.exec('BEGIN');
    try {
      db.exec(`${sql}; PRAGMA user_version = ${version + i + 1}; COMMIT`);
    } catch (err) {
      db.exec('ROLLBACK');
      throw err;
    }
  });

  type P = string | number | null;
  const one = <T>(sql: string, ...p: P[]) => db.prepare(sql).get(...p) as T | undefined;
  const all = <T>(sql: string, ...p: P[]) => db.prepare(sql).all(...p) as T[];
  const run = (sql: string, ...p: P[]) => db.prepare(sql).run(...p);

  const select = `SELECT l.*, c.name, c.email, c.phone, c.company, c.tg,
    (SELECT MIN(due) FROM tasks t WHERE t.lead_id = l.id AND t.done_at IS NULL) AS next_due,
    (SELECT text FROM tasks t WHERE t.lead_id = l.id AND t.done_at IS NULL ORDER BY due, time = '', time, id LIMIT 1) AS next_task,
    ${PAID} AS paid,
    (SELECT at FROM stage_log g WHERE g.lead_id = l.id AND g.left_at IS NULL) AS stage_at
    FROM leads l JOIN clients c ON c.id = l.client_id`;
  const now = () => new Date().toISOString();
  const log = (lead: number, kind: EventKind, text = '', subject = '') => void run(`INSERT INTO events (lead_id, at, kind, text, subject) VALUES (?, ?, ?, ?, ?)`, lead, now(), kind, text, subject);
  const touch = (lead: number) => void run(`UPDATE leads SET updated_at = ? WHERE id = ?`, now(), lead);
  const stages = () => all<Stage>(`SELECT * FROM stages ORDER BY pos`);
  const lead = (id: number) => one<Lead>(`${select} WHERE l.id = ?`, id);
  const addTask = (lead: number | null, text: string, due: string, kind: Task['kind'] = 'todo', time = '') =>
    Number(run(`INSERT INTO tasks (lead_id, due, text, kind, time) VALUES (?, ?, ?, ?, ?)`, lead, due, text, kind, time).lastInsertRowid);

  /** The contact with this email, made or renamed; without an email it is always a new contact. */
  const contact = (c: { name: string; email?: string; phone?: string; company?: string; tg?: string }, at: string) =>
    one<{ id: number }>(
      `INSERT INTO clients (email, name, phone, company, tg, created_at) VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(email) DO UPDATE SET name = excluded.name,
         phone = CASE WHEN excluded.phone != '' THEN excluded.phone ELSE clients.phone END,
         company = CASE WHEN excluded.company != '' THEN excluded.company ELSE clients.company END
       RETURNING id`,
      c.email?.trim().toLowerCase() || null, c.name, c.phone ?? '', c.company ?? '', c.tg ?? null, at,
    )!;

  /** Moves a deal to a stage and logs it in the feed. Returns the previous stage, or undefined when nothing changed. */
  const move = (id: number, status: string, reason = '') => {
    const from = one<{ status: string }>(`SELECT status FROM leads WHERE id = ?`, id)?.status;
    const names = Object.fromEntries(stages().map((s) => [s.key, s.name]));
    if (!from || from === status || !names[status]) return;
    const at = now();
    run(`UPDATE leads SET status = ?1, updated_at = ?2, closed_at = ?3, lost_reason = ?4, waiting_at = CASE WHEN ?3 IS NULL THEN waiting_at END WHERE id = ?5`, status, at, isClosed(status) ? at : null, status === 'lost' ? reason : '', id);
    run(`UPDATE stage_log SET left_at = ? WHERE lead_id = ? AND left_at IS NULL`, at, id);
    run(`INSERT INTO stage_log (lead_id, stage, at) VALUES (?, ?, ?)`, id, status, at);
    // a lost deal has nothing left to do: its open tasks must not stay in "overdue" forever
    if (status === 'lost') run(`UPDATE tasks SET done_at = ? WHERE lead_id = ? AND done_at IS NULL`, at, id);
    log(id, 'status', `${from === CHAT ? 'Website chat' : (names[from] ?? from)} → ${names[status]}${status === 'lost' && reason ? ` · ${reason}` : ''}`);
    return from;
  };

  const TASKS = `SELECT t.*, COALESCE(c.name, '') AS name, COALESCE(c.company, '') AS company FROM tasks t LEFT JOIN leads l ON l.id = t.lead_id LEFT JOIN clients c ON c.id = l.client_id`;
  const MONEY = `SELECT m.*, CASE WHEN ${COST} THEN m.who ELSE COALESCE(c.name, m.who) END AS name, CASE WHEN ${COST} THEN '' ELSE COALESCE(c.company, '') END AS company, COALESCE(l.service, '') AS service, l.status FROM money m LEFT JOIN leads l ON l.id = m.lead_id LEFT JOIN clients c ON c.id = l.client_id`;
  const moneyLine = (id: number) => one<Money>(`${MONEY} WHERE m.id = ?`, id);

  const addTag = (id: number, tag: string) => void run(`UPDATE leads SET tags = ? WHERE id = ?`, [...new Set([...tagsOf(lead(id)?.tags ?? ''), ...tagsOf(tag)])].join(', '), id);

  type Send = (rule: Rule, lead: Lead) => Promise<string>;
  /** One rule for one deal. Tasks, tags and moves happen here; `send` does what leaves the CRM and returns a line for the feed. */
  const act = async (r: Rule, id: number, logId: number, send: Send) => {
    // claimed before it runs: a rule that fails is reported in the feed, not repeated every ten minutes
    if (run(`INSERT OR IGNORE INTO rule_runs VALUES (?, ?)`, r.id, logId).changes !== 1) return;
    try {
      // a deal that comes back to a stage may still have that stage's task open: one is enough
      if (r.action === 'task') one(`SELECT 1 FROM tasks WHERE lead_id = ? AND text = ? AND done_at IS NULL`, id, r.arg) || addTask(id, r.arg, day(r.due));
      else if (r.action === 'move') move(id, r.arg, r.arg !== 'lost' ? '' : r.days ? `Automation: no activity for ${r.days} days` : 'Automation');
      else if (r.action === 'tag') addTag(id, r.arg);
      else log(id, 'auto', await send(r, lead(id)!));
    } catch (err) {
      log(id, 'auto', `Rule failed: ${err instanceof Error ? err.message : String(err)}`);
    }
  };

  return {
    /** A request from the site, a PayPal payment, a Telegram chat or a manual entry. One contact per email; without an email it is always a new contact, unless `client` names one. */
    addLead(input: { client?: number; name: string; email?: string; phone?: string; company?: string; message?: string; service?: string; lang?: string; source: string; status?: string; amount?: number; tg?: string; origin?: string; landing?: string }) {
      const at = now();
      const list = stages();
      const status = input.status === CHAT || list.some((s) => s.key === input.status) ? input.status! : list[0].key;
      const client = input.client ? { id: input.client } : contact(input, at);
      const { id } = one<{ id: number }>(
        `INSERT INTO leads (client_id, created_at, updated_at, closed_at, waiting_at, source, service, lang, message, status, amount, origin, landing) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`,
        client.id, at, at, isClosed(status) ? at : null, ASKS.includes(input.source) && status !== CHAT && !isClosed(status) ? at : null, input.source, input.service ?? '', input.lang ?? '', input.message ?? '', status, input.amount ?? 0, input.origin ?? '', input.landing ?? '',
      )!;
      run(`INSERT INTO stage_log (lead_id, stage, at) VALUES (?, ?, ?)`, id, status, at);
      log(id, 'created', input.source);
      return id;
    },
    leads(f: Filter = {}) {
      const where: string[] = [];
      const params: Record<string, string | number> = {};
      for (const [key, column] of [['status', 'l.status ='], ['client', 'l.client_id ='], ['source', 'l.source ='], ['since', 'l.created_at >=']] as const) {
        if (!f[key]) continue;
        where.push(`${column} :${key}`);
        params[key] = f[key]!;
      }
      if (f.waiting) where.push(WAITS);
      if (!f.status) where.push(`l.status != '${CHAT}'`);
      const rows = db.prepare(`${select} ${where.length ? `WHERE ${where.join(' AND ')}` : ''} ORDER BY l.created_at DESC LIMIT 2000`).all(params) as Lead[];
      // shortcut: search, tag and task filters scan the latest 2000 deals in memory (SQLite LIKE ignores case only for Latin letters), move to FTS5 beyond that
      const q = f.q?.trim().toLowerCase();
      const today = day();
      return rows.filter(
        (l) =>
          (!q || [l.name, l.email, l.phone, l.company, l.message, l.tags, l.lost_reason, ...Object.values(JSON.parse(l.extra))].join(' ').toLowerCase().includes(q)) &&
          (!f.tag || tagsOf(l.tags).includes(f.tag)) &&
          (!f.task || (!isClosed(l.status) && (f.task === 'none' ? !l.next_due : f.task === 'late' ? !!l.next_due && l.next_due < today : l.next_due === today))),
      );
    },
    lead,
    move,
    /** changes only what the patch names */
    updateLead(id: number, patch: { amount?: number; tags?: string; extra?: Record<string, string>; service?: string; offer?: string }) {
      run(
        `UPDATE leads SET amount = COALESCE(?, amount), tags = COALESCE(?, tags), extra = COALESCE(?, extra), service = COALESCE(?, service), offer = COALESCE(?, offer), updated_at = ? WHERE id = ?`,
        patch.amount ?? null, patch.tags === undefined ? null : tagsOf(patch.tags).join(', '), patch.extra ? JSON.stringify(patch.extra) : null, patch.service ?? null, patch.offer ?? null, now(), id,
      );
    },
    addTag,
    /** false when the email already belongs to another contact */
    updateClient(id: number, patch: { name: string; email?: string; phone: string; company: string; billing?: string }) {
      try {
        run(`UPDATE clients SET name = ?, email = ?, phone = ?, company = ?, billing = COALESCE(?, billing) WHERE id = ?`, patch.name, patch.email?.trim().toLowerCase() || null, patch.phone, patch.company, patch.billing ?? null, id);
        return true;
      } catch {
        return false;
      }
    },
    /**
     * A deal that began without a contact (a dialog in the site's chat) gets the name and email its visitor left in the form:
     * it goes to the contact with that email, an existing one included, and the nameless contact it began with is removed.
     */
    identify(id: number, p: { name: string; email: string; phone?: string; company?: string; message: string; service?: string }) {
      const was = one<{ client_id: number; status: string }>(`SELECT client_id, status FROM leads WHERE id = ?`, id);
      if (!was) return;
      const at = now();
      run(`UPDATE leads SET client_id = ?, message = ?, service = CASE WHEN ? != '' THEN ? ELSE service END, updated_at = ? WHERE id = ?`, contact(p, at).id, p.message, p.service ?? '', p.service ?? '', at, id);
      run(`DELETE FROM clients WHERE id = ? AND email IS NULL AND tg IS NULL AND NOT EXISTS (SELECT 1 FROM leads WHERE client_id = ?)`, was.client_id, was.client_id);
      // a chat with a contact is a request: it joins the pipeline at the first stage, and that stage's rules take it from there
      if (was.status === CHAT) move(id, stages()[0].key);
    },
    /**
     * One person, two contacts (they wrote to the bot and by email): `drop`'s deals move to `keep`, which takes the email,
     * Telegram, phone and company it lacks, and `drop` is removed. false when they are the same or one is gone.
     */
    mergeClients(keep: number, drop: number) {
      const get = (id: number) => one<{ name: string; email: string | null; tg: string | null; phone: string; company: string; billing: string; created_at: string }>(`SELECT * FROM clients WHERE id = ?`, id);
      const [a, b] = [get(keep), get(drop)];
      if (keep === drop || !a || !b) return false;
      db.exec('BEGIN');
      try {
        // email and Telegram are unique: the dropped contact lets go of them first
        run(`UPDATE clients SET email = NULL, tg = NULL WHERE id = ?`, drop);
        run(
          `UPDATE clients SET email = CASE WHEN email IS NULL OR email LIKE '%.invalid' THEN COALESCE(?, email) ELSE email END, tg = COALESCE(tg, ?),
             phone = CASE WHEN phone = '' THEN ? ELSE phone END, company = CASE WHEN company = '' THEN ? ELSE company END,
             billing = CASE WHEN billing = '' THEN ? ELSE billing END, created_at = MIN(created_at, ?) WHERE id = ?`,
          b.email, b.tg, b.phone, b.company, b.billing, b.created_at, keep,
        );
        const moved = all<{ id: number }>(`UPDATE leads SET client_id = ? WHERE client_id = ? RETURNING id`, keep, drop);
        run(`DELETE FROM clients WHERE id = ?`, drop);
        for (const l of moved) log(l.id, 'auto', `Contacts merged: ${b.name}${b.email ? ` (${b.email})` : ''} and ${a.name} are one contact now`);
        db.exec('COMMIT');
        return true;
      } catch (err) {
        db.exec('ROLLBACK');
        throw err;
      }
    },
    /** contacts with the same name as this one: likely the same person who wrote through another channel */
    namesakes: (client: number) =>
      all<{ id: number; name: string; email: string | null; tg: string | null }>(
        `SELECT id, name, email, tg FROM clients WHERE id != ?1 AND lower(trim(name)) = (SELECT lower(trim(name)) FROM clients WHERE id = ?1) ORDER BY id LIMIT 5`,
        client,
      ),
    /** what the deal has paid stays in the books, what it had yet to pay goes with it */
    deleteLead(id: number) {
      run(`DELETE FROM money WHERE lead_id = ? AND paid IS NULL`, id);
      run(`DELETE FROM leads WHERE id = ?`, id);
    },
    client: (id: number) => one<Omit<Client, 'leads' | 'paid' | 'owed' | 'last_at'>>(`SELECT * FROM clients WHERE id = ?`, id),
    /**
     * The contact with everything the CRM holds about them: deals, feeds, tasks go too (a person may ask to be erased).
     * What they paid stays in the books, without their name; what they had yet to pay goes.
     */
    deleteClient(id: number) {
      run(`DELETE FROM money WHERE paid IS NULL AND lead_id IN (SELECT id FROM leads WHERE client_id = ?)`, id);
      // a line whose deal was deleted before knows them only by name
      run(`UPDATE money AS m SET who = 'Erased client' WHERE (NOT (${COST}) AND lead_id IN (SELECT id FROM leads WHERE client_id = ?1)) OR (lead_id IS NULL AND who = (SELECT name FROM clients WHERE id = ?1))`, id);
      run(`DELETE FROM clients WHERE id = ?`, id);
    },
    waitingCount: () => one<{ n: number }>(`SELECT COUNT(*) AS n FROM leads l WHERE ${WAITS} AND l.status != '${CHAT}'`)!.n,
    /** values the filters offer */
    tags: () => [...new Set(all<{ tags: string }>(`SELECT DISTINCT tags FROM leads WHERE tags != ''`).flatMap((r) => tagsOf(r.tags)))].sort(),
    sources: () => all<{ source: string }>(`SELECT DISTINCT source FROM leads ORDER BY source`).map((r) => r.source),
    origins: () => all<{ o: string }>(`SELECT DISTINCT origin AS o FROM leads WHERE origin != '' ORDER BY o LIMIT 50`).map((x) => x.o),
    lostReasons: () => all<{ r: string }>(`SELECT DISTINCT lost_reason AS r FROM leads WHERE lost_reason != '' ORDER BY r`).map((x) => x.r),

    /**
     * A note, a letter or a Telegram message in the deal's feed. From the client's message on they wait, until the owner writes or calls;
     * a letter a rule sent (`auto`) is no answer. A website chat without a contact waits for nobody: the consultant answers it.
     */
    say(lead: number, kind: Exclude<EventKind, 'created' | 'status' | 'task'>, text: string, subject = '', auto = false) {
      log(lead, kind, text, subject);
      const at = now();
      run(`UPDATE leads SET updated_at = ? WHERE id = ?`, at, lead);
      if (kind.endsWith('_in')) run(`UPDATE leads SET waiting_at = COALESCE(waiting_at, ?) WHERE id = ? AND status != '${CHAT}'`, at, lead);
      else if (kind.endsWith('_out') && !auto) run(`UPDATE leads SET waiting_at = NULL WHERE id = ?`, lead);
    },
    /** the deal's feed, newest first */
    events: (lead: number) => all<Event>(`SELECT * FROM events WHERE lead_id = ? ORDER BY id DESC`, lead),
    /** The deal an incoming message belongs to: the contact's open deal, else their latest one. */
    dealOf: (by: 'email' | 'tg', value: string) =>
      one<{ id: number }>(`SELECT l.id FROM leads l JOIN clients c ON c.id = l.client_id WHERE c.${by} = ? ORDER BY l.status IN ('won', 'lost'), l.id DESC LIMIT 1`, value.trim().toLowerCase())?.id,
    /** Binds a Telegram chat to a contact (a chat belongs to one contact). false when there is no such contact. */
    linkTg(client: number, chat: string) {
      run(`UPDATE clients SET tg = NULL WHERE tg = ?`, chat);
      return run(`UPDATE clients SET tg = ? WHERE id = ?`, chat, client).changes === 1;
    },

    addTask,
    doneTask(id: number, result = '') {
      const t = one<{ lead_id: number | null; text: string }>(`UPDATE tasks SET done_at = ? WHERE id = ? AND done_at IS NULL RETURNING lead_id, text`, now(), id);
      if (!t?.lead_id) return;
      log(t.lead_id, 'task', result ? `${t.text} — ${result}` : t.text);
      touch(t.lead_id);
    },
    /** "Done" pressed by mistake: the task is open again and its line leaves the feed */
    reopenTask(id: number) {
      const t = one<{ lead_id: number; text: string }>(`UPDATE tasks SET done_at = NULL WHERE id = ? AND done_at IS NOT NULL RETURNING lead_id, text`, id);
      if (t) run(`DELETE FROM events WHERE id = (SELECT MAX(id) FROM events WHERE lead_id = ?1 AND kind = 'task' AND (text = ?2 OR substr(text, 1, length(?2) + 3) = ?2 || ' — '))`, t.lead_id, t.text);
    },
    editTask: (id: number, t: Pick<Task, 'text' | 'due' | 'time' | 'kind'>) => void run(`UPDATE tasks SET text = ?, due = ?, time = ?, kind = ? WHERE id = ? AND done_at IS NULL`, t.text, t.due, t.time, t.kind, id),
    /** the same task on another day */
    snoozeTask: (id: number, due: string) => void run(`UPDATE tasks SET due = ? WHERE id = ? AND done_at IS NULL`, due, id),
    deleteTask: (id: number) => void run(`DELETE FROM tasks WHERE id = ?`, id),
    /** open tasks, nearest first (within a day: the timed ones, then the rest): of one deal or of all */
    tasks(lead?: number) {
      const sql = `${TASKS} WHERE t.done_at IS NULL`;
      const order = `ORDER BY t.due, t.time = '', t.time, t.id`;
      return lead ? all<Task>(`${sql} AND t.lead_id = ? ${order}`, lead) : all<Task>(`${sql} ${order} LIMIT 1000`);
    },
    /** tasks done since a moment, the last one first; a lost deal's were closed with it, not done */
    tasksDone: (since: string) => all<Task>(`${TASKS} WHERE t.done_at >= ? AND COALESCE(l.status, '') != 'lost' ORDER BY t.done_at DESC LIMIT 50`, since),
    /** everything overdue becomes a task for today */
    pullTasks: () => void run(`UPDATE tasks SET due = ?1 WHERE done_at IS NULL AND due < ?1`, day()),
    /** open tasks due today or earlier */
    dueCount: () => one<{ n: number }>(`SELECT COUNT(*) AS n FROM tasks WHERE done_at IS NULL AND due <= ?`, day())!.n,
    /** `paid` and `owed` in cents */
    clients: () =>
      all<Client>(
        `SELECT c.*, COUNT(l.id) AS leads, COALESCE(SUM(${PAID}), 0) AS paid, COALESCE(SUM((SELECT SUM(m.cents) FROM money m WHERE m.lead_id = l.id AND ${OWED})), 0) AS owed,
           COALESCE(MAX(l.created_at), c.created_at) AS last_at
         FROM clients c LEFT JOIN leads l ON l.client_id = c.id GROUP BY c.id
         HAVING COUNT(l.id) = 0 OR SUM(l.status != '${CHAT}') > 0 ORDER BY last_at DESC LIMIT 2000`,
      ),

    /** A line of the money; its id, or undefined when PayPal's payment is in the books already. */
    addMoney: (m: NewMoney) =>
      one<{ id: number }>(
        `INSERT INTO money (lead_id, dir, who, what, cat, cents, fee, due, paid, method, ref, created_at, invoice, invoiced)
         VALUES (?1, ?2, COALESCE(NULLIF(?3, ''), (SELECT c.name FROM leads l JOIN clients c ON c.id = l.client_id WHERE l.id = ?1 AND (?2 = 'in' OR ?5 = '${REFUND}')), ''), ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14) ON CONFLICT(ref) DO NOTHING RETURNING id`,
        m.lead_id ?? null, m.dir, m.who ?? '', m.what ?? '', m.cat ?? '', m.cents, m.fee ?? 0, m.due, m.paid ?? null, m.method ?? '', m.ref ?? null, now(), m.invoice ?? null, m.invoiced ?? null,
      )?.id,
    moneyLine,
    editMoney: (id: number, m: Pick<Money, 'who' | 'what' | 'cat' | 'cents' | 'fee' | 'due' | 'paid' | 'method'>) =>
      void run(`UPDATE money SET who = ?, what = ?, cat = ?, cents = ?, fee = ?, due = ?, paid = ?, method = ? WHERE id = ?`, m.who, m.what, m.cat, m.cents, m.fee, m.due, m.paid, m.method, id),
    /** An expected line came in. false when it was paid before (or PayPal's payment is in the books already). */
    payMoney(id: number, p: Pick<Money, 'cents' | 'fee' | 'method'> & { paid: string; ref?: string }) {
      if (p.ref && one(`SELECT 1 FROM money WHERE ref = ?`, p.ref)) return false;
      return run(`UPDATE money SET cents = ?, fee = ?, method = ?, paid = ?, ref = ? WHERE id = ? AND paid IS NULL`, p.cents, p.fee, p.method, p.paid, p.ref ?? null, id).changes === 1;
    },
    deleteMoney: (id: number) => void run(`DELETE FROM money WHERE id = ?`, id),
    /** a deal's lines: what is paid first, then what is expected, each by its day */
    moneyOf: (lead: number) => all<Money>(`${MONEY} WHERE m.lead_id = ? ORDER BY m.paid IS NULL, COALESCE(m.paid, m.due), m.id`, lead),
    /** what moved from one day to before another, newest first */
    moneyIn: (from: string, to: string) => all<Money>(`${MONEY} WHERE m.paid >= ? AND m.paid < ? ORDER BY m.paid DESC, m.id DESC`, from, to),
    /** what clients owe, the oldest debt first */
    owed: () => all<Money>(`${MONEY} WHERE ${OWED} ORDER BY m.due, m.id`),
    /** Agreed deals whose lines, paid and expected, add up to less than the budget: nobody has asked for the rest. `cents` is the rest. */
    unplanned: () =>
      all<{ id: number; name: string; company: string; service: string; cents: number }>(
        `SELECT * FROM (SELECT l.id, c.name, c.company, l.service, CAST(ROUND(l.amount * 100) AS INTEGER) - COALESCE((SELECT SUM(m.cents) FROM money m WHERE m.lead_id = l.id AND m.dir = 'in'), 0) AS cents
         FROM leads l JOIN clients c ON c.id = l.client_id WHERE l.status = 'won') WHERE cents > 0 ORDER BY id`,
      ),
    /** each month that saw money: received, fees, costs, the deals it paid for */
    moneyMonths: () =>
      all<{ month: string; got: number; fees: number; costs: number }>(
        `SELECT substr(paid, 1, 7) AS month, SUM(CASE WHEN dir = 'in' THEN cents ELSE 0 END) AS got, SUM(fee) AS fees, SUM(CASE WHEN dir = 'out' THEN cents ELSE 0 END) AS costs
         FROM money WHERE paid IS NOT NULL GROUP BY month ORDER BY month DESC`,
      ),
    /** Gives the line an invoice number, once: the year and the next number in it. The count is kept, so the number of a deleted line is never given again. */
    invoice(id: number) {
      const m = moneyLine(id);
      if (!m || m.invoice || m.dir === 'out') return m?.invoice;
      const year = day().slice(0, 4);
      const { v } = one<{ v: string }>(`INSERT INTO kv VALUES ('invoices:' || ?, '1') ON CONFLICT(k) DO UPDATE SET v = v + 1 RETURNING v`, year)!;
      const no = `${year}-${v.padStart(3, '0')}`;
      run(`UPDATE money SET invoice = ?, invoiced = ? WHERE id = ?`, no, day(), id);
      return no;
    },
    /** the lines of one invoice: one, or what came of it and what is still expected */
    invoiceLines: (no: string) => all<Money>(`${MONEY} WHERE m.invoice = ? ORDER BY m.paid IS NULL, m.paid, m.id`, no),
    /** how many lines the visitor wrote in each website chat */
    chatLines: () => new Map(all<{ id: number; n: number }>(`SELECT e.lead_id AS id, COUNT(*) AS n FROM events e JOIN leads l ON l.id = e.lead_id WHERE l.status = '${CHAT}' AND e.kind = 'chat_in' GROUP BY e.lead_id`).map((r) => [r.id, r.n])),
    /** the last things clients did, across deals: requests, letters, messages, payments, a look at the pay page */
    latest: (limit: number) =>
      all<Event & { name: string; company: string }>(
        `SELECT e.*, c.name, c.company FROM events e JOIN leads l ON l.id = e.lead_id JOIN clients c ON c.id = l.client_id
         WHERE l.status != '${CHAT}' AND (e.kind IN ('created', 'mail_in', 'tg_in') OR (e.kind = 'note' AND e.text LIKE 'Paid online%') OR (e.kind = 'auto' AND e.text LIKE 'The client %')) ORDER BY e.at DESC, e.id DESC LIMIT ?`,
        limit,
      ),

    stages,
    addStage(name: string) {
      const last = one<{ p: number | null }>(`SELECT MAX(pos) AS p FROM stages WHERE pos < 1000`)!.p ?? 0;
      run(`INSERT INTO stages VALUES (?, ?, ?)`, `s${Date.now().toString(36)}`, name, last + 1);
    },
    renameStage: (key: string, name: string) => void run(`UPDATE stages SET name = ? WHERE key = ?`, name, key),
    /** Swaps an open stage with its neighbour: -1 is towards the start of the pipeline, 1 towards the end. */
    shiftStage(key: string, dir: -1 | 1) {
      const open = stages().filter((s) => !isClosed(s.key));
      const i = open.findIndex((s) => s.key === key);
      const other = open[i + dir];
      if (i < 0 || !other) return;
      run(`UPDATE stages SET pos = ? WHERE key = ?`, other.pos, key);
      run(`UPDATE stages SET pos = ? WHERE key = ?`, open[i].pos, other.key);
    },
    /** false for a closing stage, the last open stage and a stage that still holds deals */
    deleteStage(key: string) {
      if (isClosed(key) || stages().length <= 3 || one(`SELECT 1 FROM leads WHERE status = ?`, key)) return false;
      run(`DELETE FROM rules WHERE stage = ? OR (action = 'move' AND arg = ?)`, key, key);
      return run(`DELETE FROM stages WHERE key = ?`, key).changes === 1;
    },

    fields: () => all<Field>(`SELECT * FROM fields ORDER BY id`),
    addField: (name: string, kind: Field['kind'], options = '') => void run(`INSERT INTO fields (name, kind, options) VALUES (?, ?, ?)`, name, kind, tagsOf(options).join(', ')),
    /** the values stay in the deals and show again if a field with the same id is ever restored from a backup */
    deleteField: (id: number) => void run(`DELETE FROM fields WHERE id = ?`, id),

    templates: () => all<Template>(`SELECT * FROM templates ORDER BY name`),
    saveTemplate(t: Omit<Template, 'id'> & { id?: number }) {
      if (t.id) run(`UPDATE templates SET name = ?, subject = ?, body = ? WHERE id = ?`, t.name, t.subject, t.body, t.id);
      else run(`INSERT INTO templates (name, subject, body) VALUES (?, ?, ?)`, t.name, t.subject, t.body);
    },
    /** the rules that send this template go with it */
    deleteTemplate(id: number) {
      run(`DELETE FROM rules WHERE action IN ('mail', 'tg') AND arg = ?`, String(id));
      run(`DELETE FROM templates WHERE id = ?`, id);
    },

    rules: () => all<Rule>(`SELECT * FROM rules ORDER BY id`),
    /**
     * A new rule works for deals that enter the stage after it: a rule must not write to everyone who is already there.
     * A rule started by an event waits for the next one, so it holds for the deals there now.
     */
    addRule(r: Omit<Rule, 'id' | 'event' | 'off'> & { event?: Rule['event'] }) {
      const { id } = one<{ id: number }>(
        `INSERT INTO rules (stage, days, event, action, arg, due) VALUES (?, ?, ?, ?, ?, ?) RETURNING id`, r.stage, r.event ? 0 : r.days, r.event ?? '', r.action, r.arg, r.due,
      )!;
      if (!r.event) run(`INSERT INTO rule_runs SELECT ?, id FROM stage_log WHERE stage = ? AND left_at IS NULL`, id, r.stage);
    },
    deleteRule: (id: number) => void run(`DELETE FROM rules WHERE id = ?`, id),
    /** what the rule does and when; its stage and action stay */
    editRule: (id: number, r: Pick<Rule, 'days' | 'arg' | 'due'>) => void run(`UPDATE rules SET days = ?, arg = ?, due = ? WHERE id = ?`, r.days, r.arg, r.due, id),
    /** Pauses a rule or starts it again: like a new one, it then leaves alone the deals that are already in the stage. */
    pauseRule(id: number, off: boolean) {
      run(`UPDATE rules SET off = ? WHERE id = ?`, off ? 1 : 0, id);
      if (!off) run(`INSERT OR IGNORE INTO rule_runs SELECT r.id, g.id FROM rules r JOIN stage_log g ON g.stage = r.stage AND g.left_at IS NULL WHERE r.id = ? AND r.event = ''`, id);
    },
    /**
     * Runs every rule that is due, once per stay of a deal in a stage. Tasks, tags and moves happen here;
     * `send` does what leaves the CRM (letter, Telegram, webhook, notice to the owner) and returns a line for the feed.
     */
    async runRules(send: Send, at?: Date) {
      // a move makes the next stage's rules due, so look again; the cap stops rules that move a deal in a circle
      for (let pass = 0; pass < 10; pass++) {
        const due = all<Rule & { lead_id: number; log_id: number }>(
          `SELECT r.*, l.id AS lead_id, g.id AS log_id FROM rules r
           JOIN leads l ON l.status = r.stage JOIN stage_log g ON g.lead_id = l.id AND g.left_at IS NULL
           WHERE r.off = 0 AND r.event = '' AND (r.days = 0 OR julianday(?) - julianday(l.updated_at) >= r.days)
             AND NOT EXISTS (SELECT 1 FROM rule_runs x WHERE x.rule_id = r.id AND x.log_id = g.id)
             -- a reminder to the client, or giving up on them, waits while the client's own message is the last word in the feed
             AND NOT (r.days > 0 AND r.action IN ('mail', 'tg', 'move') AND COALESCE((
               SELECT kind FROM events e WHERE e.lead_id = l.id AND e.kind IN ('mail_in', 'tg_in', 'chat_in', 'mail_out', 'tg_out', 'call_out') ORDER BY e.id DESC LIMIT 1
             ), '') IN ('mail_in', 'tg_in', 'chat_in'))
           ORDER BY r.id`,
          (at ?? new Date()).toISOString(),
        );
        if (!due.length) return;
        for (const r of due) await act(r, r.lead_id, r.log_id, send);
      }
    },
    /** The rules of the deal's stage that `event` starts: once per stay in the stage, like the others. */
    async fire(id: number, event: Rule['event'], send: Send) {
      const due = all<Rule & { log_id: number }>(
        `SELECT r.*, g.id AS log_id FROM rules r JOIN leads l ON l.status = r.stage JOIN stage_log g ON g.lead_id = l.id AND g.left_at IS NULL
         WHERE l.id = ? AND r.off = 0 AND r.event = ? AND NOT EXISTS (SELECT 1 FROM rule_runs x WHERE x.rule_id = r.id AND x.log_id = g.id) ORDER BY r.id`,
        id, event,
      );
      for (const r of due) await act(r, id, r.log_id, send);
    },
    setAi: (id: number, ai: string) => void run(`UPDATE leads SET ai = ? WHERE id = ?`, ai, id),

    /** a consistent copy of the whole database into a new file, taken while the CRM keeps working */
    backup: (file: string) => void db.exec(`VACUUM INTO '${file.replaceAll("'", "''")}'`),

    /** small settings the CRM keeps for itself: the owner's Telegram chat, the last letter read */
    kv: (k: string) => one<{ v: string }>(`SELECT v FROM kv WHERE k = ?`, k)?.v,
    setKv: (k: string, v: string) => void run(`INSERT INTO kv VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v`, k, v),

    /** deals and money per stage, as the board stands now */
    stats() {
      const rows = all<{ status: string; n: number; sum: number }>(`SELECT status, COUNT(*) AS n, SUM(amount) AS sum FROM leads GROUP BY status`);
      const of = (key: 'n' | 'sum') => Object.fromEntries(stages().map((s) => [s.key, rows.find((r) => r.status === s.key)?.[key] ?? 0]));
      const chats = rows.find((r) => r.status === CHAT)?.n ?? 0;
      return { count: of('n'), sum: of('sum'), total: rows.reduce((a, r) => a + r.n, 0) - chats, chats };
    },
    /** The period's totals: deals count by when they were created, wins and losses by when they closed. */
    kpi: (since = '', until = '9') =>
      one<{ created: number; won: number; lost: number; sum: number; cycle: number | null }>(
        `SELECT (SELECT COUNT(*) FROM leads WHERE created_at >= ?1 AND created_at < ?2 AND status != '${CHAT}') AS created,
           COALESCE(SUM(status = 'won'), 0) AS won, COALESCE(SUM(status = 'lost'), 0) AS lost,
           COALESCE(SUM(CASE WHEN status = 'won' THEN amount END), 0) AS sum,
           AVG(CASE WHEN status = 'won' THEN julianday(closed_at) - julianday(created_at) END) AS cycle
         FROM leads WHERE closed_at >= ?1 AND closed_at < ?2`,
        since, until,
      )!,
    /** Analytics since a moment (ISO string; '' = all time), beside its kpi. */
    report(since = '') {
      const tops = all<{ top: number; n: number }>(
        `SELECT top, COUNT(*) AS n FROM (
           SELECT MAX(s.pos) AS top FROM stage_log g JOIN stages s ON s.key = g.stage JOIN leads l ON l.id = g.lead_id
           WHERE g.stage != 'lost' AND l.created_at >= ? GROUP BY g.lead_id
         ) GROUP BY top`,
        since,
      );
      /** deals created in the period, grouped by one of their columns: how many, how many won, for how much */
      const by = (column: 'source' | 'origin' | 'landing' | 'service') =>
        all<{ key: string; n: number; won: number; sum: number }>(
          `SELECT ${column} AS key, COUNT(*) AS n, SUM(status = 'won') AS won, COALESCE(SUM(CASE WHEN status = 'won' THEN amount END), 0) AS sum
           FROM leads WHERE created_at >= ? AND status != '${CHAT}' GROUP BY ${column} ORDER BY n DESC, key LIMIT 12`,
          since,
        );
      return {
        /** the site's AI chat: conversations, how many left a contact, how many of those became clients */
        chats: one<{ n: number; contacts: number; won: number }>(
          `SELECT COUNT(*) AS n, COALESCE(SUM(status != '${CHAT}'), 0) AS contacts, COALESCE(SUM(status = 'won'), 0) AS won FROM leads WHERE source = 'chat' AND created_at >= ?`,
          since,
        )!,
        /** how many deals got as far as each stage (a deal dragged past a stage counts as having passed it) */
        reached: stages().filter((s) => s.key !== 'lost').map((s) => ({ ...s, n: tops.reduce((a, t) => a + (t.top >= s.pos ? t.n : 0), 0) })),
        /** average days a deal stays in an open stage, the current stays included */
        stageDays: all<{ stage: string; days: number }>(
          `SELECT stage, AVG(julianday(COALESCE(left_at, ?)) - julianday(at)) AS days FROM stage_log WHERE at >= ? AND stage NOT IN ('won', 'lost') GROUP BY stage`,
          now(), since,
        ),
        sources: by('source'),
        origins: by('origin'),
        landings: by('landing').filter((x) => x.key),
        services: by('service'),
        /**
         * Days from a request to the first email, Telegram message or logged call, for the requests the client started
         * (the form, the chat, the bot) in the period; null while unanswered.
         */
        replies: all<{ days: number | null }>(
          `SELECT julianday((SELECT MIN(at) FROM events e WHERE e.lead_id = l.id AND e.kind IN ('mail_out', 'tg_out', 'call_out'))) - julianday(l.created_at) AS days
           FROM leads l WHERE l.created_at >= ? AND l.status != '${CHAT}' AND l.source IN ('form', 'chat', 'telegram')`,
          since,
        ).map((r) => r.days),
        /**
         * Of the closed deals that got as far as each open stage, how many were won: the chance of a deal there now.
         * All time, whatever the period: it takes every closed deal there is.
         */
        chances: (() => {
          const closed = all<{ top: number; won: number }>(
            `SELECT MAX(s.pos) AS top, l.status = 'won' AS won FROM stage_log g JOIN stages s ON s.key = g.stage JOIN leads l ON l.id = g.lead_id
             WHERE l.status IN ('won', 'lost') AND g.stage != 'lost' GROUP BY l.id HAVING MIN(s.pos) < 1000`, // a payment that came in won never was in the pipeline
          );
          return stages().filter((s) => !isClosed(s.key)).map((s) => {
            const passed = closed.filter((c) => c.top >= s.pos);
            return { stage: s.key, closed: passed.length, won: passed.filter((c) => c.won).length };
          });
        })(),
        lost: all<{ reason: string; n: number }>(`SELECT lost_reason AS reason, COUNT(*) AS n FROM leads WHERE status = 'lost' AND closed_at >= ? GROUP BY reason ORDER BY n DESC`, since),
        /** the last twelve months that had a win, whatever the period */
        months: all<{ month: string; n: number; sum: number }>(`SELECT substr(closed_at, 1, 7) AS month, COUNT(*) AS n, SUM(amount) AS sum FROM leads WHERE status = 'won' GROUP BY month ORDER BY month DESC LIMIT 12`),
      };
    },
  };
}
