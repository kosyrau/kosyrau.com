// Run: pnpm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { roi, horizon, leaks, type Leak } from './roi.ts';
import { allow } from './limit.ts';
import { createOrder, captureOrder, dealRef, type PayPalCfg } from './paypal.ts';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createStore, day } from './db.ts';
import { onTelegram, onMail, reply, plainOf, onOwner, alertDeal, dealButtons, today, firstTouch } from './inbox.ts';
import { sendMail } from './mail.ts';
import { brief, briefOf, dealText, parse } from './brief.ts';
import { aged, back, issue, valid, same } from './auth.ts';
import { nextUp, recipes } from './queue.ts';

/** takes migration 8 back, for the tests that start from an older file */
const UNDO_8 = 'DROP TABLE money; ALTER TABLE clients DROP COLUMN billing;';
const cfg: PayPalCfg = { clientId: 'id', secret: 'secret', env: 'sandbox' };

/** Fake PayPal: answers the token call, then the queued API response; records request bodies. */
function fakePayPal(apiResponse: unknown, status = 201) {
  const calls: { url: string; body: any }[] = [];
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    const isToken = url.endsWith('/v1/oauth2/token');
    calls.push({ url, body: isToken ? init.body : JSON.parse(init.body as string) });
    return new Response(JSON.stringify(isToken ? { access_token: 't' } : apiResponse), { status: isToken ? 200 : status });
  }) as typeof fetch;
  return calls;
}

const captured = (value: string, status = 'COMPLETED') => ({
  status: 'COMPLETED',
  payer: { email_address: 'buyer@example.com', name: { given_name: 'A', surname: 'B' } },
  purchase_units: [{ reference_id: 'audit', custom_id: '42', payments: { captures: [{ id: 'CAP1', status, amount: { currency_code: 'USD', value } }] } }],
});
const priceOf = (id: string) => (id === 'audit' ? 950 : undefined);

test('roi matches the worked example from the blog article', () => {
  const r = roi({ people: 3, hours: 10, rate: 25, share: 70, cost: 6000 });
  assert.equal(r.hoursSaved.toFixed(2), '90.93');
  assert.equal(r.monthly.toFixed(2), '2273.25');
  assert.equal(r.payback.toFixed(1), '2.6');
  assert.equal(roi({ people: 1, hours: 0, rate: 25, share: 70, cost: 100 }).payback, Infinity);
});

test('the break-even chart looks half as far again as the payback, between one and ten years', () => {
  assert.equal(horizon(2.6), 12);
  assert.equal(horizon(9), 18);
  assert.equal(horizon(500), 120);
  assert.equal(horizon(Infinity), 12);
});

test('the checklist adds the hours and picks the service', () => {
  const ops: Leak = { hours: [3, 8], fit: 'automation' }, sales: Leak = { hours: [2, 5], fit: 'growth' }, small: Leak = { hours: [1, 3], fit: 'growth' };
  assert.equal(leaks([]), null);
  assert.deepEqual(leaks([ops]), { lo: 3, hi: 8, service: 'consult' });
  assert.deepEqual(leaks([ops, ops]), { lo: 6, hi: 16, service: 'automation' });
  assert.deepEqual(leaks([sales, sales, small]), { lo: 5, hi: 13, service: 'growth' });
  assert.equal(leaks([ops, sales])!.service, 'audit'); // both sides, 5 of 13 hours on the smaller one
  assert.equal(leaks([ops, ops, small])!.service, 'automation'); // 3 of 19 hours: the other side is a footnote
});

test('rate limit blocks after max calls per key', () => {
  assert.ok(allow('k', 2) && allow('k', 2));
  assert.equal(allow('k', 2), false);
  assert.ok(allow('other', 2));
});

test('createOrder sends the catalogue price and the buyer, and returns the page to pay on', async () => {
  const item = { id: 'audit', price: 950, description: 'AI Business Audit' };
  const buyer = { ref: '42', email: 'ann@example.com', brand: 'kosyrau.com', back: 'https://kosyrau.com/checkout/audit', cancel: 'https://kosyrau.com/checkout/audit?cancelled=1' };
  const page = 'https://www.sandbox.paypal.com/checkoutnow?token=ORDER12345';
  const calls = fakePayPal({ id: 'ORDER12345', links: [{ rel: 'self', href: 'https://api' }, { rel: 'payer-action', href: page }] });
  assert.deepEqual(await createOrder(cfg, item, buyer), { id: 'ORDER12345', url: page });
  assert.match(calls[1].url, /^https:\/\/api-m\.sandbox\.paypal\.com\/v2\/checkout\/orders$/);
  const unit = calls[1].body.purchase_units[0];
  assert.deepEqual(unit.amount, { currency_code: 'USD', value: '950.00' });
  assert.equal(unit.reference_id, 'audit');
  assert.equal(unit.custom_id, '42', 'the deal comes back with the payment');
  const { email_address, experience_context } = calls[1].body.payment_source.paypal;
  assert.equal(email_address, 'ann@example.com');
  assert.equal(experience_context.return_url, buyer.back);
  assert.equal(experience_context.cancel_url, buyer.cancel);

  const odd = fakePayPal({ id: 'ORDER12345', links: [{ rel: 'approve', href: page }] });
  assert.equal((await createOrder(cfg, item, { ...buyer, ref: '', email: 'имя@почта.рф' })).url, page, 'the older name of the link');
  assert.ok(!('custom_id' in odd[1].body.purchase_units[0]), 'no deal: nothing sent, not an empty id');
  assert.ok(!('email_address' in odd[1].body.payment_source.paypal), 'an address PayPal may refuse is left out');

  fakePayPal({ id: 'ORDER12345' });
  await assert.rejects(createOrder(cfg, item, buyer), /create order failed/, 'an order without a page to pay on');
});

test('captureOrder accepts only a completed capture for the exact price', async () => {
  fakePayPal(captured('950.00'));
  const okRes = await captureOrder(cfg, 'ORDER12345', priceOf);
  assert.ok(okRes.ok && okRes.service === 'audit' && okRes.payerEmail === 'buyer@example.com' && okRes.ref === '42');

  fakePayPal(captured('1.00'));
  assert.equal((await captureOrder(cfg, 'ORDER12345', priceOf)).ok, false, 'wrong amount');

  fakePayPal(captured('950.00', 'DECLINED'));
  assert.equal((await captureOrder(cfg, 'ORDER12345', priceOf)).ok, false, 'declined capture');

  fakePayPal({ name: 'UNPROCESSABLE_ENTITY' }, 422);
  assert.equal((await captureOrder(cfg, 'ORDER12345', priceOf)).ok, false, 'PayPal error');

  fakePayPal({ name: 'UNPROCESSABLE_ENTITY', details: [{ issue: 'ORDER_ALREADY_CAPTURED' }] }, 422);
  assert.deepEqual(await captureOrder(cfg, 'ORDER12345', priceOf), { ok: false, issue: 'ORDER_ALREADY_CAPTURED' }, 'a refusal says why');

  const calls = fakePayPal(captured('950.00'));
  assert.equal((await captureOrder(cfg, '../v1/evil', priceOf)).ok, false, 'malformed id');
  assert.equal(calls.length, 0, 'malformed id never reaches PayPal');
});

const sent: string[] = [];
/** stands in for the letter / Telegram / webhook sender of the rules */
const send = async (r: { action: string; arg: string }, l: { name: string }) => {
  if (r.arg === 'fail') throw new Error('no connection');
  sent.push(`${r.action}:${r.arg}:${l.name}`);
  return `sent ${r.action}`;
};

test('crm keeps one contact per email, logs stage moves and filters deals', async () => {
  const crm = createStore(':memory:');
  const first = crm.addLead({ name: 'Ann', email: 'Ann@Example.com', message: 'Need an audit', service: 'audit', source: 'form' });
  crm.addLead({ name: 'Ann Lee', email: 'ann@example.com', company: 'Acme', source: 'payment', status: 'won', amount: 950 });
  const bobDeal = crm.addLead({ name: 'Боб', phone: '+1 555 0100', source: 'manual' });
  crm.addLead({ name: 'Cy', source: 'manual', status: 'no-such-stage' });
  await crm.runRules(send);

  assert.equal(crm.clients().length, 3, 'same email in another case is one contact; no email is always a new one');
  const ann = crm.clients().find((c) => c.email === 'ann@example.com')!;
  assert.deepEqual([ann.name, ann.company, ann.leads, ann.paid], ['Ann Lee', 'Acme', 2, 0], 'won is agreed, not paid: money counts once it is in the books (lib/money.test.ts)');
  assert.equal(crm.leads({ q: 'боб' }).length, 1, 'search ignores case in Cyrillic too');
  assert.equal(crm.leads({ client: ann.id }).length, 2);
  assert.equal(crm.leads({ status: 'new' }).length, 3, 'an unknown stage falls back to the first one');

  // a new deal gets the first stage's task from the default rule, due tomorrow
  assert.deepEqual(crm.tasks(first).map((t) => [t.text, t.due, t.kind]), [['Contact the client', day(1), 'todo']]);
  assert.equal(crm.lead(first)!.next_due, day(1));
  assert.equal(crm.dueCount(), 0);

  crm.updateLead(first, { amount: 3500, tags: 'vip,  retail ,', extra: { 1: 'Berlin' } });
  assert.equal(crm.lead(first)!.tags, 'vip, retail');
  assert.deepEqual([crm.leads({ tag: 'retail' }).length, crm.leads({ tag: 'ret' }).length, crm.leads({ q: 'berlin' }).length], [1, 0, 1], 'a tag matches whole; custom fields are searched');
  assert.deepEqual(crm.tags(), ['retail', 'vip']);
  assert.equal(crm.move(first, 'proposal'), 'new');
  assert.equal(crm.move(first, 'proposal'), undefined, 'moving to the same stage changes nothing');
  assert.equal(crm.move(first, 'nowhere'), undefined, 'an unknown stage changes nothing');
  await crm.runRules(send);
  crm.say(first, 'note', 'sent quote');
  crm.addTask(first, 'Call back', day(-1), 'call', '15:30');
  assert.equal(crm.dueCount(), 1, 'the overdue task');
  assert.equal(crm.lead(first)!.next_due, day(-1));
  assert.deepEqual([crm.leads({ task: 'late' }).length, crm.leads({ task: 'none' }).length, crm.leads({ source: 'manual' }).length], [1, 0, 2]);
  crm.doneTask(crm.tasks(first).find((t) => t.text === 'Call back')!.id, 'agreed');
  assert.deepEqual(crm.events(first).map((e) => [e.kind, e.text]), [['task', 'Call back — agreed'], ['note', 'sent quote'], ['status', 'New request → Proposal'], ['created', 'form']]);
  assert.equal(crm.tasks(first).length, 2, 'tasks of the new and proposal stages stay open');

  crm.move(first, 'won');
  assert.ok(crm.lead(first)!.closed_at);
  assert.equal(crm.tasks(bobDeal).length, 1);
  crm.move(bobDeal, 'lost', 'too expensive');
  assert.equal(crm.tasks(bobDeal).length, 0, 'a lost deal leaves no open tasks');
  assert.deepEqual([crm.lead(bobDeal)!.lost_reason, crm.lostReasons(), crm.events(bobDeal)[0].text], ['too expensive', ['too expensive'], 'New request → Lost · too expensive']);
  crm.move(bobDeal, 'new');
  assert.equal(crm.lead(bobDeal)!.lost_reason, '', 'a reopened deal forgets why it was lost');
  crm.move(bobDeal, 'lost');

  const stats = crm.stats();
  assert.deepEqual([stats.count, stats.sum.won, stats.total], [{ new: 1, contacted: 0, proposal: 0, won: 2, lost: 1 }, 4450, 4]);
  const report = crm.report();
  assert.deepEqual({ ...crm.kpi(), cycle: 0 }, { created: 4, won: 2, lost: 1, sum: 4450, cycle: 0 });
  assert.deepEqual(report.reached.map((s) => [s.key, s.n]), [['new', 4], ['contacted', 2], ['proposal', 2], ['won', 2]], 'a deal dragged past a stage counts as having passed it');
  assert.deepEqual({ ...report.sources.find((r) => r.key === 'form') }, { key: 'form', n: 1, won: 1, sum: 3500 });
  assert.deepEqual(report.lost.map((r) => ({ ...r })), [{ reason: '', n: 1 }]);
  assert.deepEqual([crm.kpi('2999-01-01').created, crm.kpi('', '2000-01-01').created], [0, 0], 'nothing after a future date, nothing before the first deal');

  assert.equal(crm.updateClient(crm.lead(first)!.client_id, { name: 'Ann', email: 'ann@example.com', phone: '', company: '' }), true);
  const bob = crm.clients().find((c) => c.name === 'Боб')!;
  assert.equal(crm.updateClient(bob.id, { name: 'Боб', email: 'ANN@example.com', phone: '', company: '' }), false, 'email of another contact');

  crm.deleteLead(first);
  assert.equal(crm.lead(first), undefined);
  assert.equal(crm.events(first).length, 0, 'the feed goes with the deal');
});

test('crm rules run once per stay in a stage, on entry or after idle days', async () => {
  const crm = createStore(':memory:');
  for (const r of crm.rules()) crm.deleteRule(r.id);
  const old = crm.addLead({ name: 'Old', source: 'manual' });
  crm.addRule({ stage: 'new', days: 0, action: 'mail', arg: '1', due: 1 });
  crm.addRule({ stage: 'new', days: 3, action: 'move', arg: 'contacted', due: 1 });
  crm.addRule({ stage: 'contacted', days: 0, action: 'tag', arg: 'auto', due: 1 });
  crm.addRule({ stage: 'contacted', days: 0, action: 'hook', arg: 'fail', due: 1 });
  sent.length = 0;
  await crm.runRules(send);
  assert.deepEqual(sent, [], 'a new rule does not write to deals that are already in the stage');

  const fresh = crm.addLead({ name: 'New', source: 'form' });
  await crm.runRules(send);
  await crm.runRules(send);
  assert.deepEqual(sent, ['mail:1:New'], 'the entry rule ran once');
  assert.equal(crm.lead(fresh)!.status, 'new', 'three idle days have not passed');

  await crm.runRules(send, new Date(Date.now() + 4 * 86_400_000));
  const l = crm.lead(fresh)!;
  assert.deepEqual([l.status, l.tags, crm.lead(old)!.status], ['contacted', 'auto', 'new'], 'the idle rule moved the deal and the next stage ran its rules');
  assert.deepEqual(crm.events(fresh).filter((e) => e.kind === 'auto').map((e) => e.text), ['Rule failed: no connection', 'sent mail'], 'the feed says what automation did and what failed');

  crm.move(fresh, 'new');
  await crm.runRules(send);
  assert.deepEqual(sent, ['mail:1:New', 'mail:1:New'], 'a deal that comes back to the stage gets its rules again');

  crm.addStage('Счёт');
  const added = crm.stages().find((s) => s.name === 'Счёт')!;
  crm.shiftStage(added.key, -1);
  assert.deepEqual(crm.stages().map((s) => s.name), ['New request', 'In progress', 'Счёт', 'Proposal', 'Won', 'Lost']);
  assert.deepEqual([crm.deleteStage('won'), crm.deleteStage('new'), crm.deleteStage('contacted')], [false, false, true], 'closing stages and stages with deals stay');
  assert.equal(crm.rules().length, 1, 'rules of a deleted stage and moves into it are gone');
});

test('a reminder to the client waits while the client has the last word; giving up says why', async () => {
  const crm = createStore(':memory:');
  for (const r of crm.rules()) crm.deleteRule(r.id);
  crm.addRule({ stage: 'new', days: 3, action: 'mail', arg: '1', due: 1 });
  crm.addRule({ stage: 'new', days: 3, action: 'task', arg: 'Check in', due: 0 });
  crm.addRule({ stage: 'new', days: 7, action: 'move', arg: 'lost', due: 1 });
  const id = crm.addLead({ name: 'Ann', email: 'ann@example.com', source: 'form' });
  crm.say(id, 'mail_out', 'Here is the quote');
  crm.say(id, 'mail_in', 'Thanks, one question');
  const later = (days: number) => new Date(Date.now() + days * 86_400_000);
  sent.length = 0;
  await crm.runRules(send, later(4));
  await crm.runRules(send, later(8));
  assert.deepEqual(sent, [], 'no reminder to a client who is waiting for an answer');
  assert.equal(crm.lead(id)!.status, 'new', 'nor is the deal given up');
  assert.deepEqual(crm.tasks(id).map((t) => t.text), ['Check in'], 'the owner still gets the task');

  crm.say(id, 'mail_out', 'The answer');
  await crm.runRules(send, later(4));
  assert.deepEqual(sent, ['mail:1:Ann'], 'once the owner has answered, the reminder goes');
  await crm.runRules(send, later(8));
  assert.deepEqual([crm.lead(id)!.status, crm.lead(id)!.lost_reason], ['lost', 'Automation: no activity for 7 days'], 'a deal the rules give up on says why');
});

test('rules started by an event: the client wrote or booked a call while the deal is in the stage, once per stay', async () => {
  const crm = createStore(':memory:');
  const sent: string[] = [];
  const send = async (r: { action: string; arg: string }) => (sent.push(r.arg), 'sent');
  for (const r of crm.rules()) crm.deleteRule(r.id); // the default task rules
  const id = crm.addLead({ name: 'Ann', email: 'ann@example.com', source: 'form' });
  crm.move(id, 'proposal');
  // added while the deal is already in the stage: an event rule still holds for it
  crm.addRule({ stage: 'proposal', days: 5, event: 'reply', action: 'move', arg: 'contacted', due: 0 });
  crm.addRule({ stage: 'contacted', days: 0, event: 'booked', action: 'task', arg: 'Prepare for the call', due: 0 });
  crm.addRule({ stage: 'contacted', days: 0, event: 'reply', action: 'alert', arg: 'Answer', due: 0 });
  assert.equal(crm.rules()[0].days, 0, 'an event rule has no days');

  await crm.runRules(send);
  assert.equal(crm.lead(id)!.status, 'proposal', 'time alone does not start an event rule');
  await crm.fire(id, 'booked', send);
  assert.equal(crm.tasks(id).length, 0, 'a rule of another stage does not run');
  await crm.fire(id, 'reply', send);
  assert.equal(crm.lead(id)!.status, 'contacted');
  await crm.fire(id, 'reply', send);
  await crm.fire(id, 'reply', send);
  assert.deepEqual(sent, ['Answer'], 'once per stay in the stage');
  await crm.fire(id, 'booked', send);
  assert.deepEqual(crm.tasks(id).map((t) => t.text), ['Prepare for the call']);
});

test('crm takes a copy of itself while it works', () => {
  const crm = createStore(':memory:');
  crm.addLead({ name: 'Ann', email: 'ann@example.com', source: 'form' });
  const file = join(mkdtempSync(join(tmpdir(), 'crm-')), "it's.db");
  crm.backup(file);
  assert.deepEqual(createStore(file).clients().map((c) => c.email), ['ann@example.com']);
});

test('crm moves website chats without a contact out of the first stage', () => {
  const file = join(mkdtempSync(join(tmpdir(), 'crm-')), 'crm.db');
  createStore(file);
  const db = new DatabaseSync(file);
  // what a release before the chats list left: every dialog a deal in the first stage, with the task its rule gave it
  db.exec(`
    PRAGMA user_version = 3;
    ALTER TABLE leads DROP COLUMN origin; ALTER TABLE leads DROP COLUMN landing; ALTER TABLE leads DROP COLUMN ai; ALTER TABLE rules DROP COLUMN event; ALTER TABLE leads DROP COLUMN waiting_at; ALTER TABLE leads DROP COLUMN offer; ALTER TABLE rules DROP COLUMN off; ${UNDO_8} -- later migrations add them back
    INSERT INTO clients (id, email, name, phone, company, created_at) VALUES
      (1, NULL, 'Chat visitor', '', '', '2026-12-01'), (2, 'bob@example.com', 'Bob', '', '', '2026-12-01'), (3, NULL, 'Chat visitor', '', '', '2026-12-01'), (4, NULL, 'Eve', '+1 555', '', '2026-12-01');
    INSERT INTO leads (id, client_id, created_at, updated_at, source, status) VALUES
      (1, 1, '2026-12-01', '2026-12-01', 'chat', 'new'), (2, 2, '2026-12-01', '2026-12-01', 'chat', 'new'), (3, 3, '2026-12-01', '2026-12-01', 'chat', 'lost'), (4, 4, '2026-12-01', '2026-12-01', 'chat', 'new');
    INSERT INTO stage_log (lead_id, stage, at) VALUES (1, 'new', '2026-12-01'), (2, 'new', '2026-12-01'), (3, 'lost', '2026-12-01'), (4, 'new', '2026-12-01');
    INSERT INTO tasks (lead_id, due, text) VALUES (1, '2026-12-02', 'Contact the client'), (1, '2026-12-03', 'Ask what bot they need'), (2, '2026-12-02', 'Contact the client');
  `);
  db.close();
  const crm = createStore(file);
  assert.deepEqual([1, 2, 3, 4].map((id) => crm.lead(id)!.status), ['chat', 'new', 'lost', 'new'], 'only a nameless chat in the first stage moves; a closed one and one with a phone stay');
  assert.deepEqual([crm.tasks(1).map((t) => t.text), crm.tasks(2).length], [['Ask what bot they need'], 1], "a rule's task closes, one added by hand stays");
  assert.deepEqual(crm.leads().map((l) => l.id).sort(), [2, 3, 4], 'chats are not in the pipeline');
  assert.deepEqual(crm.leads({ status: 'chat' }).map((l) => l.id), [1]);
  assert.deepEqual([crm.stats().total, crm.stats().chats, crm.kpi().created], [3, 1, 3]);
  assert.deepEqual(crm.clients().map((c) => c.name).sort(), ['Bob', 'Chat visitor', 'Eve'], 'a contact with only a chat is not listed');
});

test('crm upgrades a database of the first release without losing data', async () => {
  const file = join(mkdtempSync(join(tmpdir(), 'crm-')), 'crm.db');
  const v1 = new DatabaseSync(file);
  v1.exec(`
    CREATE TABLE clients (id INTEGER PRIMARY KEY, email TEXT UNIQUE, name TEXT NOT NULL, phone TEXT NOT NULL DEFAULT '', company TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL);
    CREATE TABLE leads (id INTEGER PRIMARY KEY, client_id INTEGER NOT NULL REFERENCES clients(id) ON DELETE CASCADE, created_at TEXT NOT NULL, updated_at TEXT NOT NULL, closed_at TEXT,
      source TEXT NOT NULL, service TEXT NOT NULL DEFAULT '', lang TEXT NOT NULL DEFAULT '', message TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'new', amount REAL NOT NULL DEFAULT 0, tags TEXT NOT NULL DEFAULT '');
    CREATE INDEX leads_status ON leads(status, created_at);
    CREATE TABLE events (id INTEGER PRIMARY KEY, lead_id INTEGER NOT NULL REFERENCES leads(id) ON DELETE CASCADE, at TEXT NOT NULL, kind TEXT NOT NULL, text TEXT NOT NULL DEFAULT '');
    CREATE INDEX events_lead ON events(lead_id, id);
    CREATE TABLE tasks (id INTEGER PRIMARY KEY, lead_id INTEGER NOT NULL REFERENCES leads(id) ON DELETE CASCADE, due TEXT NOT NULL, text TEXT NOT NULL, done_at TEXT);
    CREATE INDEX tasks_open ON tasks(done_at, due);
    CREATE TABLE stage_tasks (status TEXT PRIMARY KEY, text TEXT NOT NULL, days INTEGER NOT NULL);
    INSERT INTO stage_tasks VALUES ('new', '', 1), ('contacted', 'Send the quote', 2), ('proposal', 'Remind', 3);
    INSERT INTO clients VALUES (1, 'ann@example.com', 'Ann', '', 'Acme', '2026-12-01T10:00:00.000Z');
    INSERT INTO leads VALUES (1, 1, '2026-12-01T10:00:00.000Z', '2026-12-02T10:00:00.000Z', NULL, 'form', 'audit', 'en', 'Hello', 'contacted', 500, 'vip');
    INSERT INTO events VALUES (1, 1, '2026-12-01T10:00:00.000Z', 'created', 'form'), (2, 1, '2026-12-02T10:00:00.000Z', 'status', 'new>contacted');
    INSERT INTO tasks VALUES (1, 1, '2026-12-04', 'Send the quote', NULL);
  `);
  v1.close();

  for (const pass of ['upgrade', 'reopen']) {
    const crm = createStore(file);
    await crm.runRules(send);
    const l = crm.lead(1)!;
    assert.deepEqual([l.name, l.status, l.amount, l.tags, l.extra, l.waiting_at, l.stage_at], ['Ann', 'contacted', 500, 'vip', '{}', null, '2026-12-02T10:00:00.000Z'], pass);
    assert.deepEqual(crm.tasks(1).map((t) => [t.text, t.kind, t.time]), [['Send the quote', 'todo', '']], 'the stage task is not added a second time');
    assert.deepEqual(crm.rules().map((r) => [r.stage, r.action, r.arg, r.due]), [['contacted', 'task', 'Send the quote', 2], ['proposal', 'task', 'Remind', 3]], 'a blank stage task was off and stays off');
    assert.equal(crm.events(1).length, 2);
  }
  const old = new DatabaseSync(`${file}.v0.bak`);
  assert.equal((old.prepare('SELECT COUNT(*) AS n FROM stage_tasks').get() as { n: number }).n, 3, 'the data as it was is kept next to the file');
  old.close();
});

test('crm moves its own Russian texts to English and keeps what the owner typed', () => {
  const file = join(mkdtempSync(join(tmpdir(), 'crm-')), 'crm.db');
  createStore(file);
  const db = new DatabaseSync(file);
  // the state a release before English left: its default texts, plus the owner's own
  db.exec(`
    PRAGMA user_version = 2;
    ALTER TABLE leads DROP COLUMN origin; ALTER TABLE leads DROP COLUMN landing; ALTER TABLE leads DROP COLUMN ai; ALTER TABLE rules DROP COLUMN event; ALTER TABLE leads DROP COLUMN waiting_at; ALTER TABLE leads DROP COLUMN offer; ALTER TABLE rules DROP COLUMN off; ${UNDO_8} -- later migrations add them back
    UPDATE stages SET name = CASE key WHEN 'new' THEN 'Новая заявка' WHEN 'contacted' THEN 'Звонок' WHEN 'proposal' THEN 'Предложение' WHEN 'won' THEN 'Сделка' ELSE 'Отказ' END;
    UPDATE rules SET arg = 'Связаться с клиентом' WHERE stage = 'new';
    INSERT INTO clients VALUES (1, NULL, 'Посетитель чата', '', '', '2026-12-01T10:00:00.000Z', NULL), (2, NULL, 'Боб', '', '', '2026-12-01T10:00:00.000Z', NULL);
    INSERT INTO leads (id, client_id, created_at, updated_at, source, status) VALUES (1, 1, '2026-12-01', '2026-12-01', 'form', 'new');
    INSERT INTO tasks (lead_id, due, text) VALUES (1, '2026-12-02', 'Связаться с клиентом'), (1, '2026-12-03', 'Позвонить');
    INSERT INTO events (lead_id, at, kind, text) VALUES
      (1, '1', 'status', 'Новая заявка → Сделка'), (1, '2', 'status', 'Звонок → Отказ · Сделка сорвалась'), (1, '3', 'status', 'Сделка закрыта → Предложение'),
      (1, '4', 'auto', 'Диалог с AI-консультантом · страница /services'), (1, '5', 'auto', 'Автоматизация: отправлен шаблон «Привет»'),
      (1, '6', 'auto', 'Правило не выполнено: вебхук не ответил'), (1, '7', 'note', 'Новая заявка от друга'),
      (1, '8', 'note', 'Правило не выполнено: моя заметка'), (1, '9', 'status', 'Новая заявка → Отказ · сказал: A → Сделка · нет'), (1, '10', 'status', 'В работе → Отказ · A → Сделка');
  `);
  db.close();
  const crm = createStore(file);
  assert.deepEqual(crm.stages().map((s) => s.name), ['New request', 'Звонок', 'Proposal', 'Won', 'Lost'], 'a renamed stage keeps its name');
  assert.equal(crm.rules().find((r) => r.stage === 'new')!.arg, 'Contact the client');
  assert.deepEqual(crm.tasks(1).map((t) => t.text), ['Contact the client', 'Позвонить']);
  assert.deepEqual(crm.clients().map((c) => c.name).sort(), ['Chat visitor', 'Боб']);
  assert.deepEqual(crm.events(1).map((e) => e.text).reverse(), [
    'New request → Won', 'Звонок → Lost · Сделка сорвалась', 'Сделка закрыта → Proposal',
    'Conversation with the AI consultant · page /services', 'Automation: sent template “Привет”',
    'Rule failed: вебхук не ответил', 'Новая заявка от друга',
    'Правило не выполнено: моя заметка', 'New request → Lost · сказал: A → Сделка · нет', 'In progress → Lost · A → Сделка',
  ]);
});

test('incoming Telegram messages and letters find their deal', () => {
  const crm = createStore(':memory:');
  const sign = (id: number) => `sig${id}`;
  const say = (chat: string, text: string, lang = 'en') => onTelegram(crm, { chat, name: 'Ann', text, lang }, sign);
  const won = crm.addLead({ name: 'Ann', email: 'ann@example.com', source: 'payment', status: 'won' });
  const open = crm.addLead({ name: 'Ann', email: 'ann@example.com', source: 'form' });
  const client = crm.lead(open)!.client_id;

  // the owner binds the notice chat with the one-time code
  crm.setKv('tg_code', 'abc');
  assert.equal(say('7', '/start owner-wrong').reply, 'Hi! Write your question here and Vitali will reply in this chat.');
  assert.match(say('7', '/start owner-abc').reply!, /CRM alerts/);
  assert.deepEqual([crm.kv('tg_owner'), crm.kv('tg_code')], ['7', '']);

  // a contact opens their link; a forged one is just a greeting
  assert.equal(say('42', `/start c${client}-forged`).lead, undefined);
  assert.deepEqual(say('42', `/start c${client}-sig${client}`, 'ru'), { reply: 'Готово. Сообщения от Виталия будут приходить сюда, отвечать можно здесь же.', alert: 'Ann connected Telegram', lead: open });
  assert.equal(say('42', 'Is Friday ok?').lead, open, 'the open deal, not the won one');
  assert.deepEqual([!!crm.lead(open)!.waiting_at, crm.waitingCount(), crm.events(open)[0].kind], [true, 1, 'tg_in']);
  crm.say(open, 'tg_out', 'Yes');
  assert.equal(crm.lead(open)!.waiting_at, null, 'an answer ends the wait');

  // an unknown sender becomes a deal with the chat bound
  const stranger = say('99', 'Need a site');
  assert.deepEqual([crm.lead(stranger.lead!)!.source, crm.lead(stranger.lead!)!.tg, crm.lead(stranger.lead!)!.message], ['telegram', '99', 'Need a site']);
  assert.equal(say('99', 'And a CRM').lead, stranger.lead, 'their next message goes to the same deal');

  // letters: a known sender's reply without the quoted letter; unknown senders are ignored
  assert.equal(onMail(crm, { from: 'ANN@example.com', subject: 'Re: Quote', text: 'Looks good.\n\nOn Mon, Dec 7, 2026 at 10:00 AM Vitali <v@kosyrau.com>\nwrote:\n> Here is the quote' }), open);
  assert.deepEqual([crm.events(open)[0].kind, crm.events(open)[0].subject, crm.events(open)[0].text], ['mail_in', 'Re: Quote', 'Looks good.']);
  assert.equal(onMail(crm, { from: 'spam@example.com', subject: 'Hi', text: 'Buy' }), undefined);
  crm.move(open, 'lost');
  assert.equal(crm.dealOf('email', 'ann@example.com'), open, 'with no open deal: the latest one');
  assert.equal(won < open, true);
  assert.equal(reply('Да, подходит\n\nпн, 7 дек. 2026 г. в 10:00, Vitali <v@kosyrau.com>:\n> Привет'), 'Да, подходит');
  assert.equal(reply('> only a quote'), '> only a quote', 'nothing above the quote: keep the text');
});

test('the alerts chat: a reply to an alert reaches the client, buttons and commands act on deals', () => {
  const crm = createStore(':memory:');
  const base = 'https://example.com';
  const tg = crm.addLead({ name: 'Ann', email: 'ann@example.com', source: 'telegram', tg: '42', company: 'Acme' });
  const mail = crm.addLead({ name: 'Bob', email: 'bob@example.com', source: 'form' });
  const nobody = crm.addLead({ name: 'Cy', source: 'manual' });
  const alert = (id: number, text = 'New request') => `${text}\n↩ Reply to this message to write to the client.\n${base}/crm/lead/${id}`;

  // the deal is the alert's last line, even after lines of what was done; a link the client typed does not count
  assert.equal(alertDeal(alert(tg, `Telegram · Ann: see ${base}/crm/lead/${mail}`)), tg);
  assert.equal(alertDeal(`${alert(tg)}\n✓ Ann: moved to In progress`), tg);
  assert.equal(alertDeal(`Tasks for today: 1\n\n${base}/crm/desk`), undefined);
  assert.equal(alertDeal(onOwner(crm, { text: '/find example.com' }, base).reply), undefined, 'a reply to a list of deals goes to nobody');

  // a reply goes by the way the client last wrote, with the letter's subject
  assert.deepEqual(onOwner(crm, { text: 'Friday works', replyTo: alert(tg) }, base).send, { lead: tg, via: 'tg', subject: 'Your request', text: 'Friday works' });
  crm.say(tg, 'mail_in', 'About the quote', 'Quote');
  assert.deepEqual(onOwner(crm, { text: 'Sure', replyTo: alert(tg) }, base).send, { lead: tg, via: 'mail', subject: 'Re: Quote', text: 'Sure' });
  assert.equal(onOwner(crm, { text: 'Hi', replyTo: alert(mail) }, base).send?.via, 'mail');
  assert.deepEqual([onOwner(crm, { text: 'Hi', replyTo: alert(nobody) }, base).send, onOwner(crm, { text: 'Hi', replyTo: alert(nobody) }, base).reply], [undefined, 'Cy has no Telegram or email yet: nothing to send to. The message was not saved.']);
  assert.equal(onOwner(crm, { text: 'Hi', replyTo: 'Tasks for today: 1' }, base).send, undefined, 'a reply to a message about no deal sends nothing');

  // /note writes to the deal; /find; anything else is the help
  assert.equal(onOwner(crm, { text: '/note asked for a discount', replyTo: alert(mail) }, base).reply, 'Note added to Bob.');
  assert.deepEqual([crm.events(mail)[0].kind, crm.events(mail)[0].text], ['note', 'asked for a discount']);
  assert.match(onOwner(crm, { text: '/find acme' }, base).reply, /^• Ann, Acme · New request · https:\/\/example\.com\/crm\/lead\/\d+$/);
  assert.match(onOwner(crm, { text: 'hello' }, base).reply, /^This is your CRM alerts chat/);

  // buttons: open, a task, the next open stage; none to a closing stage; a chat's next stage is the first one
  assert.deepEqual(dealButtons(crm, mail, base), [[{ text: 'Open', url: `${base}/crm/lead/${mail}` }, { text: 'Task for tomorrow', data: `tk:${mail}` }, { text: '→ In progress', data: `mv:${mail}:contacted` }]]);
  crm.move(mail, 'proposal');
  assert.equal(dealButtons(crm, mail, base)[0].length, 2, 'no one-tap win');
  const chat = crm.addLead({ name: 'Chat visitor', source: 'chat', status: 'chat' });
  assert.deepEqual(dealButtons(crm, chat, base)[0][2], { text: '→ New request', data: `mv:${chat}:new` });

  // the day: tasks due with their Done buttons, and who waits for an answer
  crm.addTask(nobody, 'Call back', day(-1), 'call', '10:00');
  const t = today(crm, base);
  assert.equal(t.empty, false);
  assert.match(t.text, /^Tasks for today: \d+\n1\. Overdue · 10:00 Call back · Cy/);
  assert.match(t.text, /Awaiting your answer: 2\n• Ann, Acme.+\n• Bob/, 'Ann wrote by email, Bob sent the form: who waits longer stands first');
  assert.deepEqual(t.buttons, [[{ text: '✓ 1. Call back', data: `dn:${crm.tasks(nobody)[0].id}` }]]);
  assert.deepEqual(onOwner(crm, { text: '/today' }, base).buttons, t.buttons);
});

test('where a visitor came from: a tagged link, the site that sent them, or direct; junk is nothing', () => {
  const v = (ref: string, page: string) => firstTouch(JSON.stringify({ ref, page, at: 1 }));
  assert.deepEqual(v('https://www.google.com', '/blog/x?utm_source=LinkedIn&utm_campaign=Launch%20week'), { origin: 'linkedin · launch week', landing: '/blog/x' });
  assert.deepEqual(v('https://www.google.com', '/ru/services'), { origin: 'google.com', landing: '/ru/services' });
  assert.deepEqual(v('', '/'), { origin: 'direct', landing: '/' });
  for (const junk of [undefined, 'not json', 'null', '7', '{"page":"//evil.com/x"}', '{"page":"/\\\\evil.com/x"}', '{"page":"/\\\\["}', '{"page":"https://evil.com"}', JSON.stringify({ ref: 'not a url', page: 5 })])
    assert.deepEqual(firstTouch(junk), { origin: '', landing: '' });
  assert.equal(v('not a url', '/').origin, 'direct', 'a broken referrer is no referrer');
});

test('analytics: channels and pages, the first reply, the chance of each stage; one person in two contacts becomes one', () => {
  const crm = createStore(':memory:');
  const t = (lead: number) => crm.events(lead)[0].at; // when the last event of the deal happened
  const a = crm.addLead({ name: 'Ann', email: 'ann@example.com', source: 'form', service: 'audit', origin: 'google.com', landing: '/blog/x' });
  const b = crm.addLead({ name: 'Bob', email: 'bob@example.com', source: 'form', origin: 'google.com', landing: '/' });
  const c = crm.addLead({ name: 'Ann', source: 'telegram', tg: '42' });
  crm.addLead({ name: 'Paid', email: 'p@example.com', source: 'payment', status: 'won', amount: 900 });
  crm.say(a, 'mail_out', 'Hello', 'Hi');
  assert.ok(t(a) >= crm.lead(a)!.created_at);

  const r = crm.report();
  assert.deepEqual(r.origins.map((x) => [x.key, x.n]), [['', 2], ['google.com', 2]]);
  assert.deepEqual(r.landings.map((x) => x.key), ['/', '/blog/x'], 'deals with no page are left out');
  assert.deepEqual(r.services.find((x) => x.key === 'audit')?.n, 1);
  assert.equal(r.replies.length, 3, 'the form and Telegram requests; not the payment');
  assert.deepEqual([r.replies.filter((d) => d === null).length, r.replies.filter((d) => d !== null && d < 0.01).length], [2, 1]);

  // chances: of the closed deals that got as far as a stage, the share won; a payment that came in won is no evidence
  assert.deepEqual(r.chances.map((x) => [x.stage, x.closed, x.won]), [['new', 0, 0], ['contacted', 0, 0], ['proposal', 0, 0]]);
  crm.move(a, 'proposal');
  crm.move(a, 'won');
  crm.move(b, 'lost');
  assert.deepEqual(crm.report().chances.map((x) => [x.stage, x.closed, x.won]), [['new', 2, 1], ['contacted', 1, 1], ['proposal', 1, 1]]);

  // the Telegram Ann is the email Ann: one contact with both, her deals together, the merge in each moved deal's feed
  const [ann, tgAnn] = [crm.lead(a)!.client_id, crm.lead(c)!.client_id];
  assert.deepEqual(crm.namesakes(tgAnn).map((x) => x.id), [ann]);
  assert.equal(crm.mergeClients(tgAnn, tgAnn), false);
  assert.equal(crm.mergeClients(tgAnn, ann), true);
  assert.deepEqual([crm.lead(a)!.client_id, crm.lead(a)!.email, crm.lead(a)!.tg], [tgAnn, 'ann@example.com', '42']);
  assert.equal(crm.events(a)[0].text, 'Contacts merged: Ann (ann@example.com) and Ann are one contact now');
  assert.equal(crm.clients().filter((x) => x.name === 'Ann').length, 1);
  assert.equal(crm.mergeClients(tgAnn, ann), false, 'the merged contact is gone');
  assert.equal(crm.addLead({ name: 'Ann again', email: 'ANN@example.com', source: 'form' }) && crm.clients().filter((x) => x.email === 'ann@example.com').length, 1, 'her email still finds her');
});

test("the AI's read of a deal: it sees the request and the feed oldest first, and answers a brief or an error", async () => {
  const s = createStore(join(mkdtempSync(join(tmpdir(), 'crm-')), 'crm.db'));
  const id = s.addLead({ name: 'Ann', email: 'ann@x.com', company: 'Acme', service: 'site', message: 'Need a site by May', source: 'form', lang: 'de' });
  s.say(id, 'mail_out', 'Hello Ann', 'Your request');
  s.say(id, 'mail_in', 'Budget is 3000');
  s.say(id, 'call_out', 'Agreed on $900 by phone');
  const text = dealText(s.lead(id)!, s.events(id), { stage: 'New', service: 'Website' });
  assert.match(text, /a call or an answer outside the CRM: Agreed on \$900 by phone/, 'the AI reads what was agreed in a call');
  assert.match(text, /Client: Ann, Acme\nStage: New\nService asked about: Website/);
  assert.match(text, /Their request:\nNeed a site by May/);
  assert.ok(text.indexOf('Vitali, email (Your request): Hello Ann') < text.indexOf('Client, email: Budget is 3000'), 'oldest first');
  assert.doesNotMatch(text, /created/i, 'the "deal created" line is not part of the talk');

  const ok = { summary: 'Wants a site by May for $3000.', hot: 'hot', why: 'Clear need and budget.', next: 'Send a quote.', subject: 'Ihre Website', reply: 'Hallo Ann, ...' };
  const sent: any[] = [];
  const fake = (answer: object) => ({ beta: { messages: { create: async (p: unknown) => (sent.push(p), answer) } } }) as any;
  const o = { model: 'claude-opus-5-5', effort: 'low' as const, fallback: true, knowledge: 'Websites from $1000', deal: text };
  assert.deepEqual(await brief(fake({ stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify(ok) }] }), o), ok);
  assert.equal(sent[0].output_config.format.type, 'json_schema');
  assert.equal(sent[0].fallbacks, 'default');
  assert.match(sent[0].system, /Websites from \$1000/);
  await brief(fake({ stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify(ok) }] }), { ...o, fallback: false });
  assert.equal(sent[1].fallbacks, undefined, 'a model without a fallback asks for none');
  await assert.rejects(brief(fake({ stop_reason: 'refusal', content: [] }), o), /declined/);
  assert.throws(() => parse(JSON.stringify({ ...ok, hot: 'boiling' })), /did not answer/);
  assert.throws(() => parse('not json'));

  s.setAi(id, JSON.stringify({ at: 'now', ...ok }));
  assert.equal(briefOf(s.lead(id)!)?.hot, 'hot');
  assert.equal(briefOf({ ai: '' }), undefined);
  assert.equal(briefOf({ ai: '{broken' }), undefined);
});

test("a pay link's order names its deal and the amount in cents; anything else is no deal", () => {
  assert.deepEqual(dealRef('deal-12-150050'), { id: 12, price: 1500.5 });
  assert.deepEqual(dealRef('deal-12-150050-7'), { id: 12, price: 1500.5, line: 7 }, 'and the payment of the plan it covers');
  for (const junk of ['deal-12-0', 'deal-x-100', 'site', 'deal-1-100-2-3', undefined, 7]) assert.equal(dealRef(junk), undefined, String(junk));
});

test('a letter that came as HTML only is read as text', () => {
  const html =
    '<html><head><style>p{color:red}</style></head><body><div>Да, подходит &amp; спасибо!<br>Жду&nbsp;счёт &#8212; Анна</div>' +
    '<p>Tom &lt;tom@example.com&gt; &bogus; &#99999999;</p><blockquote>Привет<blockquote>старое</blockquote>ещё</blockquote><!-- x --></body></html>';
  assert.equal(plainOf(html), 'Да, подходит & спасибо!\nЖду счёт — Анна\nTom <tom@example.com> &bogus; &#99999999;');
  assert.equal(plainOf('<blockquote>only a quote</blockquote>'), 'only a quote', 'nothing above the quote: keep the text');
  assert.equal(plainOf('<p>broken <style>p{} <!-- never closed <b'), 'broken');
  assert.equal(reply(plainOf('<div>Looks good.</div><div>On Mon, Dec 7, 2026 Vitali &lt;v@kosyrau.com&gt; wrote:</div><blockquote>Here is the quote</blockquote>')), 'Looks good.');
});

test('a mail server that cannot be reached is named in the error', async () => {
  // nothing listens on 127.0.0.1:2525, so the connection is refused at once
  await assert.rejects(sendMail({ user: 'a@b.c', pass: 'x', smtp: '127.0.0.1', port: 2525, imap: '', from: 'a@b.c' }, 'a@b.c', 's', 't'), /cannot reach 127\.0\.0\.1:2525/);
});

test('crm session tokens expire and cannot be forged', () => {
  const token = issue('pw', 1000, 0);
  assert.ok(valid(token, 'pw', 999));
  assert.equal(valid(token, 'pw', 1001), false, 'expired');
  assert.equal(valid(token, 'other-password', 999), false, 'signed with another password');
  assert.equal(valid(`999999999.${token.split('.')[1]}`, 'pw', 999), false, 'tampered expiry');
  assert.equal(valid(undefined, 'pw'), false);
  assert.ok(same('pw', 'pw') && !same('pw', 'pW'));
});

test('a client waits from their message until the owner answers or calls; a letter from a rule is no answer', () => {
  const crm = createStore(':memory:');
  const id = crm.addLead({ name: 'Ann', email: 'ann@example.com', source: 'form' });
  const at = crm.lead(id)!.waiting_at;
  assert.equal(at, crm.lead(id)!.created_at, 'a request waits from its first minute');
  crm.say(id, 'mail_out', 'We got your request', 'Hello', true);
  crm.say(id, 'mail_in', 'Any news?');
  crm.say(id, 'note', 'busy week');
  assert.equal(crm.lead(id)!.waiting_at, at, 'an automatic letter, a second message and a note change nothing');
  assert.deepEqual([crm.leads({ waiting: true }).length, crm.waitingCount()], [1, 1]);
  crm.say(id, 'call_out', 'Talked on the phone');
  assert.equal(crm.lead(id)!.waiting_at, null, 'a logged call is an answer');
  assert.ok(crm.report().replies[0] !== null);
  crm.say(id, 'tg_in', 'One more thing');
  crm.move(id, 'lost');
  assert.equal(crm.lead(id)!.waiting_at, null, 'a closed deal waits for nothing');
  crm.say(id, 'mail_in', 'I changed my mind');
  assert.equal(crm.waitingCount(), 1, 'until the client writes again');
  // deals the owner started, a call the client booked, a chat the consultant answers
  for (const source of ['manual', 'cal']) assert.equal(crm.lead(crm.addLead({ name: 'Bo', source }))!.waiting_at, null);
  const chat = crm.addLead({ name: 'Chat visitor', source: 'chat', status: 'chat' });
  crm.say(chat, 'chat_in', 'Hi');
  assert.equal(crm.lead(chat)!.waiting_at, null);
  crm.identify(chat, { name: 'Eve', email: 'eve@example.com', message: 'Hi' });
  crm.say(chat, 'chat_in', 'Form in chat · Eve');
  assert.ok(crm.lead(chat)!.waiting_at, 'with a contact left, the visitor is a client who waits');
  assert.ok(crm.lead(crm.addLead({ name: 'Flo', source: 'chat' }))!.waiting_at, 'the form sent in the chat before any message is a request too');
});

test('the upgrade marks who was waiting: unread messages and unanswered requests, not deals already in work', () => {
  const file = join(mkdtempSync(join(tmpdir(), 'crm-')), 'crm.db');
  createStore(file);
  const db = new DatabaseSync(file);
  db.exec(`
    PRAGMA user_version = 6;
    ALTER TABLE leads DROP COLUMN waiting_at; ALTER TABLE leads DROP COLUMN offer; ALTER TABLE rules DROP COLUMN off; ${UNDO_8}
    INSERT INTO clients (id, email, name, phone, company, created_at) VALUES (1, 'ann@example.com', 'Ann', '', '', '2026-12-01');
    INSERT INTO leads (id, client_id, created_at, updated_at, source, status, unread) VALUES
      (1, 1, '2026-12-01', '2026-12-05', 'form', 'contacted', 1), (2, 1, '2026-12-02', '2026-12-02', 'form', 'new', 0), (3, 1, '2026-12-02', '2026-12-02', 'form', 'new', 0),
      (4, 1, '2026-12-02', '2026-12-02', 'form', 'contacted', 0), (5, 1, '2026-12-02', '2026-12-02', 'manual', 'new', 0), (6, 1, '2026-12-02', '2026-12-02', 'chat', 'chat', 1);
    INSERT INTO events (lead_id, at, kind, text) VALUES (1, '2026-12-04', 'mail_in', 'Hi'), (3, '2026-12-03', 'mail_out', 'Hello');
  `);
  db.close();
  const crm = createStore(file);
  assert.deepEqual([1, 2, 3, 4, 5, 6].map((id) => crm.lead(id)!.waiting_at), ['2026-12-04', '2026-12-02', null, null, null, null]);
});

test('the desk: every deal once, under its strongest reason, the most urgent first', () => {
  const crm = createStore(':memory:');
  const add = (name: string, source = 'manual', hot = '') => {
    const id = crm.addLead({ name, source });
    if (hot) crm.setAi(id, JSON.stringify({ hot }));
    return id;
  };
  const list = (now?: Date) => nextUp(crm, now).map((n) => [n.lead.name, n.why]);
  assert.deepEqual(list(), []);
  add('Cold form', 'form', 'cold');
  const hot = add('Hot form', 'form', 'hot');
  add('Buyer', 'payment');
  const late = add('Late');
  add('Idle');
  const fine = add('Fine');
  crm.addTask(hot, 'Contact the client', day(-3));
  crm.addTask(late, 'Send', day(-1));
  crm.addTask(fine, 'Call', day(2));
  assert.deepEqual(list(), [['Hot form', 'waiting'], ['Cold form', 'waiting'], ['Buyer', 'checkout'], ['Late', 'late'], ['Idle', 'idle']]);
  crm.say(hot, 'mail_out', 'Hello');
  assert.deepEqual(list().slice(2, 4), [['Hot form', 'late'], ['Late', 'late']], 'answered: its overdue task is what is left');
  crm.move(fine, 'contacted');
  assert.deepEqual(list(new Date(Date.now() + 8 * 86_400_000)).find(([n]) => n === 'Fine'), ['Fine', 'late']);
  crm.doneTask(crm.tasks(fine)[0].id);
  assert.deepEqual(list(new Date(Date.now() + 8 * 86_400_000)).find(([n]) => n === 'Fine'), ['Fine', 'cold']);
  crm.move(fine, 'won');
  assert.equal(list().some(([n]) => n === 'Fine'), false, 'a closed deal with nothing to do or to pay is out');
  const of = (id: number) => nextUp(crm).find((n) => n.lead.id === id);
  crm.updateLead(fine, { amount: 1000 });
  assert.deepEqual([of(fine)?.why, of(fine)?.rest], ['bill', 100_000], 'agreed, and nobody has asked for the money');
  const half = crm.addMoney({ dir: 'in', lead_id: fine, cents: 50_000, due: day(-2) })!;
  assert.deepEqual([of(fine)?.why, of(fine)?.owes?.id], ['owed', half]);
  crm.payMoney(half, { cents: 50_000, fee: 0, method: '', paid: day() });
  assert.equal(of(fine)?.rest, 50_000);
  crm.addTask(fine, 'Ask for a review', day());
  crm.addTask(fine, 'Hand over', day(-1));
  assert.deepEqual([of(fine)?.why, of(fine)?.task?.text, of(fine)?.more], ['late', 'Hand over', 1], 'the work of a won deal is work too');
  crm.addTask(null, 'Pay the taxes', day(-1));
  assert.deepEqual(crm.tasks().filter((t) => t.lead_id === null).map((t) => [t.text, t.name]), [['Pay the taxes', '']], 'a task without a deal');
});

test('tasks move, change, reopen and go; a paused rule rests and then leaves the deals there alone', async () => {
  const crm = createStore(':memory:');
  const id = crm.addLead({ name: 'Ann', source: 'manual' });
  const t = crm.addTask(id, 'Send', day());
  crm.snoozeTask(t, day(3));
  crm.editTask(t, { text: 'Send the offer', due: day(4), time: '10:00', kind: 'mail' });
  assert.deepEqual(crm.tasks(id).map((x) => [x.text, x.due, x.time, x.kind]), [['Send the offer', day(4), '10:00', 'mail']]);
  crm.say(id, 'note', 'x');
  crm.doneTask(t, 'agreed');
  crm.reopenTask(t);
  assert.deepEqual([crm.tasks(id).length, crm.events(id).map((e) => e.kind)], [1, ['note', 'created']], 'undone: the task is back, its line is gone');
  crm.deleteTask(t);
  assert.equal(crm.tasks(id).length, 0);

  const rule = crm.rules().find((r) => r.stage === 'new')!;
  crm.pauseRule(rule.id, true);
  await crm.runRules(send);
  assert.equal(crm.tasks(id).length, 0, 'paused');
  crm.pauseRule(rule.id, false);
  await crm.runRules(send);
  assert.equal(crm.tasks(id).length, 0, 'started again: not for a deal already in the stage');
  crm.editRule(rule.id, { days: 0, arg: 'Write to them', due: 0 });
  const next = crm.addLead({ name: 'Bob', source: 'manual' });
  await crm.runRules(send);
  assert.deepEqual(crm.tasks(next).map((x) => [x.text, x.due]), [['Write to them', day()]]);

  // the ready-made rules name stages that exist, also when the owner removed "Proposal"
  crm.deleteStage('proposal');
  const keys = crm.stages().map((s) => s.key);
  for (const r of recipes(crm.stages()).flatMap((x) => x.rules)) assert.ok(keys.includes(r.stage) && (r.action !== 'move' || keys.includes(r.arg)), r.arg);
});

test('erasing a contact takes their deals; a deal can be added for a known contact; a patch changes only what it names', () => {
  const crm = createStore(':memory:');
  const a = crm.addLead({ name: 'Ann', phone: '+1 555', source: 'manual' });
  const client = crm.lead(a)!.client_id;
  const b = crm.addLead({ client, name: 'Ann', source: 'manual' });
  assert.equal(crm.clients().length, 1);
  crm.updateLead(a, { amount: 500, tags: 'vip', extra: { 1: 'x' } });
  crm.updateLead(a, { offer: 'A site in two weeks', service: 'audit' });
  crm.addTag(a, 'spring');
  const l = crm.lead(a)!;
  assert.deepEqual([l.amount, l.tags, l.extra, l.offer, l.service], [500, 'vip, spring', '{"1":"x"}', 'A site in two weeks', 'audit']);
  crm.deleteClient(client);
  assert.deepEqual([crm.client(client), crm.lead(a), crm.lead(b), crm.clients().length], [undefined, undefined, undefined, 0]);
});

test('after the login the owner lands only on an address inside the crm', () => {
  assert.deepEqual(['/crm/lead/5', '/crm?waiting=on', '/crm'].map(back), ['/crm/lead/5', '/crm?waiting=on', '/crm']);
  for (const bad of [undefined, null, '', 'https://evil.com', '//evil.com', '/crm.evil.com', '/crmx', '/crm/login?next=/crm', '/crm/\\evil.com']) assert.equal(back(bad), '/crm/desk');
  assert.deepEqual([aged(issue('pw', 7 * 86_400_000, 0), 0), aged(issue('pw', 7 * 86_400_000, 0), 2 * 86_400_000)], [false, true]);
});
