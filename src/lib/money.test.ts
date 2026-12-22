// Run: pnpm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createStore, day, REFUND } from './db.ts';
import { addMonths, cash, dueNow, paidOf, period, split, toCents, totals } from './money.ts';

test('money typed by a person becomes whole cents, and a sum on the page is the sum in the books', () => {
  for (const [typed, cents] of [['1,234.50', 123450], ['1234,5', 123450], ['$1 200', 120000], ['1,200', 120000], ['0.29', 29], [19.99, 1999], ['-5', 0], ['abc', 0], ['', 0], [null, 0], ['1e99', 0]] as const) assert.equal(toCents(typed), cents, String(typed));
  assert.deepEqual([cash(123400), cash(123450), cash(-5005), cash(0)], ['$1,234', '$1,234.50', '-$50.05', '$0']);
});

test('a plan divides the budget without losing a cent, a part a month', () => {
  assert.deepEqual(split(100_001, 'half', '2026-01-31').map((p) => [p.cents, p.due]), [[50_001, '2026-01-31'], [50_000, '2026-02-28']]);
  for (const sum of [1, 33, 99_999, 350_007]) for (const plan of ['full', 'half', 'stages'] as const) assert.equal(split(sum, plan).reduce((a, p) => a + p.cents, 0), sum, `${plan} of ${sum}`);
  assert.deepEqual([addMonths('2026-12-15', 1), addMonths('2028-01-30', 1)], ['2027-01-15', '2028-02-29']);
});

test('periods are calendar ones, each with the one before it', () => {
  const at = new Date(2027, 0, 15);
  const p = (k: string) => { const x = period(k, at); return [x.label, x.from, x.to, x.before?.label, x.before?.from]; };
  assert.deepEqual(p(''), ['January 2027', '2027-01-01', '2027-02-01', 'December 2026', '2026-12-01']);
  assert.deepEqual(p('last'), ['December 2026', '2026-12-01', '2027-01-01', 'November 2026', '2026-11-01']);
  assert.deepEqual(p('quarter'), ['Q1 2027', '2027-01-01', '2027-04-01', 'Q4 2026', '2026-10-01']);
  assert.deepEqual(p('year'), ['2027', '2027-01-01', '2028-01-01', '2026', '2026-01-01']);
  assert.deepEqual(p('2026-02'), ['February 2026', '2026-02-01', '2026-03-01', 'January 2026', '2026-01-01']);
  assert.deepEqual([p('all'), p('2026-13')[0]], [['All time', '', '9', undefined, undefined], 'January 2027']);
});

test('a deal paid in parts: what the link asks for, what is owed, what came', () => {
  const crm = createStore(':memory:');
  const id = crm.addLead({ name: 'Ann', email: 'ann@example.com', source: 'manual', amount: 3500 });
  const now = () => dueNow(crm.lead(id)!.amount, crm.moneyOf(id));
  assert.deepEqual([now().cents, now().line], [350_000, undefined], 'no plan: the whole budget');
  for (const p of split(350_000, 'half')) crm.addMoney({ ...p, dir: 'in', lead_id: id });
  assert.deepEqual([now().cents, now().part], [175_000, [1, 2]]);
  assert.equal(crm.owed().length, 0, 'a plan is not a debt before the client says yes');
  const [first, second] = crm.moneyOf(id);
  assert.equal(crm.invoice(first.id), `${day().slice(0, 4)}-001`);
  assert.deepEqual(crm.owed().map((m) => m.id), [first.id], 'but an invoice is');

  assert.equal(crm.payMoney(first.id, { cents: 175_000, fee: 6_155, method: 'PayPal', paid: day(), ref: 'CAP1' }), true);
  assert.equal(crm.payMoney(first.id, { cents: 175_000, fee: 0, method: '', paid: day() }), false, 'paid once');
  assert.equal(crm.addMoney({ dir: 'in', lead_id: id, cents: 175_000, due: day(), paid: day(), ref: 'CAP1' }), undefined, "PayPal's payment is one line however often it reports it");
  crm.move(id, 'won');
  assert.deepEqual([crm.lead(id)!.paid, now().cents, now().part, crm.owed().map((m) => m.cents)], [175_000, 175_000, [2, 2], [175_000]]);
  assert.equal(crm.unplanned().length, 0);
  crm.deleteMoney(second.id);
  assert.deepEqual([crm.unplanned().map((x) => x.cents), now().cents], [[175_000], 175_000], 'nobody asked for the rest');

  crm.addMoney({ dir: 'out', cat: REFUND, lead_id: id, cents: 5_000, due: day(), paid: day() });
  crm.addMoney({ dir: 'out', cat: 'Contractor', who: 'Host', lead_id: id, cents: 2_000, due: day(), paid: day() });
  assert.deepEqual(crm.moneyOf(id).map((m) => m.name), ['Ann', 'Ann', 'Host'], 'a cost goes by whom it was paid to, a refund by the client');
  assert.deepEqual([crm.lead(id)!.paid, paidOf(crm.moneyOf(id))], [170_000, 170_000], 'a refund lowers what is paid, a cost does not');
  assert.deepEqual(totals(crm.moneyIn(day(), day(1))), { got: 175_000, fees: 6_155, costs: 7_000, profit: 161_845 });
  assert.deepEqual(crm.moneyMonths().map((m) => ({ ...m })), [{ month: day().slice(0, 7), got: 175_000, fees: 6_155, costs: 7_000 }]);
  assert.deepEqual(crm.clients().map((c) => [c.paid, c.owed]), [[170_000, 0]]);
  const number = () => {
    const line = crm.addMoney({ dir: 'in', cents: 100, due: day() })!;
    return [crm.invoice(line), crm.invoice(line), crm.deleteMoney(line)].slice(0, 2);
  };
  assert.deepEqual([number(), number()], [2, 3].map((n) => Array(2).fill(`${day().slice(0, 4)}-00${n}`)), 'numbers follow each other, once each, also after a line is deleted');

  crm.move(id, 'lost', 'Changed their mind');
  crm.addMoney({ dir: 'in', lead_id: id, cents: 100, due: day(-9) });
  assert.equal(crm.owed().some((m) => m.lead_id === id), false, 'a lost deal owes nothing');
});

test('the books outlive the deal: what is paid stays without it, what is expected goes, an erased person leaves no name', () => {
  const crm = createStore(':memory:');
  const add = () => {
    const id = crm.addLead({ name: 'Ann', email: 'ann@example.com', source: 'manual', amount: 100 });
    crm.addMoney({ dir: 'in', lead_id: id, cents: 5_000, due: day(), paid: day() });
    crm.addMoney({ dir: 'in', lead_id: id, cents: 5_000, due: day() });
    crm.addMoney({ dir: 'out', cat: REFUND, lead_id: id, cents: 1_000, due: day(), paid: day() });
    crm.addMoney({ dir: 'out', cat: 'Contractor', lead_id: id, cents: 2_000, due: day(), paid: day() });
    return id;
  };
  crm.deleteLead(add());
  assert.deepEqual(crm.moneyIn('', '9').map((m) => [m.lead_id, m.name, m.cents]), [[null, '', 2_000], [null, 'Ann', 1_000], [null, 'Ann', 5_000]], 'a cost nobody named is not put on the client');
  assert.equal(crm.owed().length, 0);
  crm.deleteClient(crm.lead(add())!.client_id);
  assert.deepEqual(crm.moneyIn('', '9').map((m) => m.name), ['', 'Erased client', 'Erased client', '', 'Erased client', 'Erased client']);
});

test('the upgrade makes a payment of every won deal, once, and drops the task a rule gave twice', async () => {
  const file = join(mkdtempSync(join(tmpdir(), 'crm-')), 'crm.db');
  createStore(file);
  const db = new DatabaseSync(file);
  db.exec(`
    PRAGMA user_version = 7; DROP TABLE money; ALTER TABLE clients DROP COLUMN billing;
    INSERT INTO clients (id, email, name, phone, company, created_at) VALUES (1, 'ann@example.com', 'Ann', '', '', '2026-12-01');
    INSERT INTO leads (id, client_id, created_at, updated_at, closed_at, source, status, amount) VALUES
      (1, 1, '2026-12-01', '2026-12-05', '2026-12-05T10:00:00.000Z', 'form', 'won', 950.5), (2, 1, '2026-12-01', '2026-12-06', '2026-12-06T10:00:00.000Z', 'manual', 'won', 700),
      (3, 1, '2026-12-01', '2026-12-05', '2026-12-05T10:00:00.000Z', 'form', 'won', 0), (4, 1, '2026-12-01', '2026-12-05', NULL, 'form', 'new', 300);
    INSERT INTO kv VALUES ('paid:2', '50000');
    INSERT INTO tasks (lead_id, due, text) VALUES (4, '2026-12-02', 'Contact the client'), (4, '2026-12-03', 'Contact the client'), (4, '2026-12-02', 'Mine'), (4, '2026-12-03', 'Mine');
  `);
  db.close();
  for (const pass of ['upgrade', 'reopen']) {
    const crm = createStore(file);
    assert.deepEqual(crm.moneyIn('', '9').map((m) => [m.lead_id, m.cents, m.paid, m.method, m.name]), [[2, 50_000, '2026-12-06', 'PayPal', 'Ann'], [1, 95_050, '2026-12-05', '', 'Ann']], pass);
    assert.deepEqual(crm.tasks(4).map((t) => t.text).sort(), ['Contact the client', 'Mine', 'Mine'], 'two tasks typed by hand stay');
  }
  // a deal that comes back to a stage gets no second copy of the task that is still open there
  const crm = createStore(file);
  const id = crm.addLead({ name: 'Bo', source: 'manual' });
  for (const to of ['', 'contacted', 'new']) {
    if (to) crm.move(id, to);
    await crm.runRules(async () => '');
  }
  assert.deepEqual(crm.tasks(id).map((t) => t.text).sort(), ['Contact the client', 'Send a proposal']);
});
