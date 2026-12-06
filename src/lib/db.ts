// CRM storage: contacts, deals, each deal's feed and tasks in one SQLite file (built into Node, no dependency).
// shortcut: the schema is created once and has no migrations, add them before changing a column on a database with real data.
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

export const STATUSES = ['new', 'contacted', 'proposal', 'won', 'lost'] as const;
export type Status = (typeof STATUSES)[number];
export const isStatus = (v: unknown): v is Status => STATUSES.includes(v as Status);
export const isClosed = (s: Status) => s === 'won' || s === 'lost';

export type Lead = {
  id: number; client_id: number; created_at: string; updated_at: string; closed_at: string | null;
  source: string; service: string; lang: string; message: string;
  status: Status; amount: number; tags: string;
  name: string; email: string | null; phone: string; company: string;
  /** due date of the nearest open task, null when the deal has none */
  next_due: string | null;
};
export type Client = { id: number; name: string; email: string | null; phone: string; company: string; created_at: string; leads: number; paid: number; last_at: string };
export type Event = { id: number; lead_id: number; at: string; kind: 'created' | 'note' | 'status' | 'task'; text: string };
export type Task = { id: number; lead_id: number; due: string; text: string; done_at: string | null; name: string; company: string };

/** Local calendar date as YYYY-MM-DD; the server's TZ variable decides what "today" is. */
export const day = (offset = 0, from = new Date()) => {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
export const isDay = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));

export function createStore(path: string) {
  if (path !== ':memory:') mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS clients (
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
    -- automation: the task a deal gets when it enters a stage (empty text = off)
    CREATE TABLE IF NOT EXISTS stage_tasks (status TEXT PRIMARY KEY, text TEXT NOT NULL, days INTEGER NOT NULL);
    INSERT OR IGNORE INTO stage_tasks VALUES ('new', 'Связаться с клиентом', 1), ('contacted', 'Отправить предложение', 2), ('proposal', 'Напомнить о предложении', 3);
  `);
  const select = `SELECT l.*, c.name, c.email, c.phone, c.company,
    (SELECT MIN(due) FROM tasks t WHERE t.lead_id = l.id AND t.done_at IS NULL) AS next_due
    FROM leads l JOIN clients c ON c.id = l.client_id`;
  const now = () => new Date().toISOString();
  const log = (lead: number, kind: Event['kind'], text = '') => void db.prepare(`INSERT INTO events (lead_id, at, kind, text) VALUES (?, ?, ?, ?)`).run(lead, now(), kind, text);
  const touch = (lead: number) => void db.prepare(`UPDATE leads SET updated_at = ? WHERE id = ?`).run(now(), lead);
  const autoTask = (lead: number, status: Status) => {
    const rule = db.prepare(`SELECT text, days FROM stage_tasks WHERE status = ? AND text != ''`).get(status) as { text: string; days: number } | undefined;
    if (rule) db.prepare(`INSERT INTO tasks (lead_id, due, text) VALUES (?, ?, ?)`).run(lead, day(rule.days), rule.text);
  };

  return {
    /** A request from the site, a PayPal payment or a manual entry. One contact per email; without an email it is always a new contact. */
    addLead(input: { name: string; email?: string; phone?: string; company?: string; message?: string; service?: string; lang?: string; source: string; status?: Status; amount?: number }) {
      const at = now();
      const status = input.status ?? 'new';
      const client = db
        .prepare(
          `INSERT INTO clients (email, name, phone, company, created_at) VALUES (?, ?, ?, ?, ?)
           ON CONFLICT(email) DO UPDATE SET name = excluded.name,
             phone = CASE WHEN excluded.phone != '' THEN excluded.phone ELSE clients.phone END,
             company = CASE WHEN excluded.company != '' THEN excluded.company ELSE clients.company END
           RETURNING id`,
        )
        .get(input.email?.trim().toLowerCase() || null, input.name, input.phone ?? '', input.company ?? '', at) as { id: number };
      const lead = db
        .prepare(`INSERT INTO leads (client_id, created_at, updated_at, closed_at, source, service, lang, message, status, amount) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`)
        .get(client.id, at, at, isClosed(status) ? at : null, input.source, input.service ?? '', input.lang ?? '', input.message ?? '', status, input.amount ?? 0) as { id: number };
      log(lead.id, 'created', input.source);
      autoTask(lead.id, status);
      return lead.id;
    },
    leads(filter: { status?: Status; client?: number; q?: string } = {}) {
      const where = [filter.status && 'l.status = :status', filter.client && 'l.client_id = :client'].filter(Boolean).join(' AND ');
      const params: Record<string, string | number> = {};
      if (filter.status) params.status = filter.status;
      if (filter.client) params.client = filter.client;
      const rows = db.prepare(`${select} ${where ? `WHERE ${where}` : ''} ORDER BY l.created_at DESC LIMIT 2000`).all(params) as Lead[];
      // shortcut: search scans the latest 2000 deals in memory (SQLite LIKE ignores case only for Latin letters), move to FTS5 beyond that
      const q = filter.q?.trim().toLowerCase();
      return q ? rows.filter((l) => [l.name, l.email, l.phone, l.company, l.message, l.tags].join(' ').toLowerCase().includes(q)) : rows;
    },
    lead: (id: number) => db.prepare(`${select} WHERE l.id = ?`).get(id) as Lead | undefined,
    /** Moves a deal to a stage, logs it in the feed and adds the stage's automatic task. Returns the previous stage, or undefined when nothing changed. */
    move(id: number, status: Status) {
      const row = db.prepare(`SELECT status FROM leads WHERE id = ?`).get(id) as { status: Status } | undefined;
      if (!row || row.status === status) return;
      const at = now();
      db.prepare(`UPDATE leads SET status = ?, updated_at = ?, closed_at = ? WHERE id = ?`).run(status, at, isClosed(status) ? at : null, id);
      log(id, 'status', `${row.status}>${status}`);
      autoTask(id, status);
      return row.status;
    },
    updateLead(id: number, patch: { amount: number; tags: string }) {
      db.prepare(`UPDATE leads SET amount = ?, tags = ?, updated_at = ? WHERE id = ?`).run(patch.amount, patch.tags, now(), id);
    },
    /** false when the email already belongs to another contact */
    updateClient(id: number, patch: { name: string; email?: string; phone: string; company: string }) {
      try {
        db.prepare(`UPDATE clients SET name = ?, email = ?, phone = ?, company = ? WHERE id = ?`).run(patch.name, patch.email?.trim().toLowerCase() || null, patch.phone, patch.company, id);
        return true;
      } catch {
        return false;
      }
    },
    deleteLead: (id: number) => void db.prepare(`DELETE FROM leads WHERE id = ?`).run(id),
    note(lead: number, text: string) {
      log(lead, 'note', text);
      touch(lead);
    },
    /** the deal's feed, newest first */
    events: (lead: number) => db.prepare(`SELECT * FROM events WHERE lead_id = ? ORDER BY id DESC`).all(lead) as Event[],
    addTask: (lead: number, text: string, due: string) => void db.prepare(`INSERT INTO tasks (lead_id, due, text) VALUES (?, ?, ?)`).run(lead, due, text),
    doneTask(id: number) {
      const t = db.prepare(`UPDATE tasks SET done_at = ? WHERE id = ? AND done_at IS NULL RETURNING lead_id, text`).get(now(), id) as { lead_id: number; text: string } | undefined;
      if (t) log(t.lead_id, 'task', t.text);
    },
    /** open tasks, nearest first: of one deal or of all */
    tasks(lead?: number) {
      const sql = `SELECT t.*, c.name, c.company FROM tasks t JOIN leads l ON l.id = t.lead_id JOIN clients c ON c.id = l.client_id WHERE t.done_at IS NULL`;
      return (lead ? db.prepare(`${sql} AND t.lead_id = ? ORDER BY t.due, t.id`).all(lead) : db.prepare(`${sql} ORDER BY t.due, t.id LIMIT 1000`).all()) as Task[];
    },
    /** open tasks due today or earlier */
    dueCount: () => (db.prepare(`SELECT COUNT(*) AS n FROM tasks WHERE done_at IS NULL AND due <= ?`).get(day()) as { n: number }).n,
    clients: () =>
      db
        .prepare(
          `SELECT c.*, COUNT(l.id) AS leads, COALESCE(SUM(CASE WHEN l.status = 'won' THEN l.amount END), 0) AS paid, COALESCE(MAX(l.created_at), c.created_at) AS last_at
           FROM clients c LEFT JOIN leads l ON l.client_id = c.id GROUP BY c.id ORDER BY last_at DESC LIMIT 2000`,
        )
        .all() as Client[],
    /** deals and money per stage */
    stats() {
      const rows = db.prepare(`SELECT status, COUNT(*) AS n, SUM(amount) AS sum FROM leads GROUP BY status`).all() as { status: Status; n: number; sum: number }[];
      const of = (key: 'n' | 'sum') => Object.fromEntries(STATUSES.map((s) => [s, rows.find((r) => r.status === s)?.[key] ?? 0])) as Record<Status, number>;
      return { count: of('n'), sum: of('sum'), total: rows.reduce((a, r) => a + r.n, 0) };
    },
    /** where deals come from and what was won each month */
    report: () => ({
      sources: db
        .prepare(`SELECT source, COUNT(*) AS n, SUM(status = 'won') AS won, COALESCE(SUM(CASE WHEN status = 'won' THEN amount END), 0) AS sum FROM leads GROUP BY source ORDER BY n DESC`)
        .all() as { source: string; n: number; won: number; sum: number }[],
      months: db
        .prepare(`SELECT substr(closed_at, 1, 7) AS month, COUNT(*) AS n, SUM(amount) AS sum FROM leads WHERE status = 'won' GROUP BY month ORDER BY month DESC LIMIT 12`)
        .all() as { month: string; n: number; sum: number }[],
    }),
    stageTasks: () => db.prepare(`SELECT * FROM stage_tasks`).all() as { status: Status; text: string; days: number }[],
    setStageTask: (status: Status, text: string, days: number) =>
      void db.prepare(`INSERT INTO stage_tasks VALUES (?, ?, ?) ON CONFLICT(status) DO UPDATE SET text = excluded.text, days = excluded.days`).run(status, text, days),
  };
}
