// Run: pnpm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { roi, horizon, leaks, type Leak } from './roi.ts';
import { allow } from './limit.ts';
import { createOrder, captureOrder, type PayPalCfg } from './paypal.ts';
import { createStore, day } from './db.ts';
import { issue, valid, same } from './auth.ts';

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
  purchase_units: [{ reference_id: 'audit', payments: { captures: [{ id: 'CAP1', status, amount: { currency_code: 'USD', value } }] } }],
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

test('createOrder sends the catalogue price to the sandbox API', async () => {
  const calls = fakePayPal({ id: 'ORDER12345' });
  assert.equal(await createOrder(cfg, { id: 'audit', price: 950, description: 'AI Business Audit' }), 'ORDER12345');
  assert.match(calls[1].url, /^https:\/\/api-m\.sandbox\.paypal\.com\/v2\/checkout\/orders$/);
  assert.deepEqual(calls[1].body.purchase_units[0].amount, { currency_code: 'USD', value: '950.00' });
  assert.equal(calls[1].body.purchase_units[0].reference_id, 'audit');
});

test('captureOrder accepts only a completed capture for the exact price', async () => {
  fakePayPal(captured('950.00'));
  const okRes = await captureOrder(cfg, 'ORDER12345', priceOf);
  assert.ok(okRes.ok && okRes.service === 'audit' && okRes.payerEmail === 'buyer@example.com');

  fakePayPal(captured('1.00'));
  assert.equal((await captureOrder(cfg, 'ORDER12345', priceOf)).ok, false, 'wrong amount');

  fakePayPal(captured('950.00', 'DECLINED'));
  assert.equal((await captureOrder(cfg, 'ORDER12345', priceOf)).ok, false, 'declined capture');

  fakePayPal({ name: 'UNPROCESSABLE_ENTITY' }, 422);
  assert.equal((await captureOrder(cfg, 'ORDER12345', priceOf)).ok, false, 'PayPal error');

  const calls = fakePayPal(captured('950.00'));
  assert.equal((await captureOrder(cfg, '../v1/evil', priceOf)).ok, false, 'malformed id');
  assert.equal(calls.length, 0, 'malformed id never reaches PayPal');
});

test('crm keeps one contact per email, logs stage moves and sets tasks', () => {
  const crm = createStore(':memory:');
  const first = crm.addLead({ name: 'Ann', email: 'Ann@Example.com', message: 'Need an audit', service: 'audit', source: 'form' });
  crm.addLead({ name: 'Ann Lee', email: 'ann@example.com', company: 'Acme', source: 'payment', status: 'won', amount: 950 });
  crm.addLead({ name: 'Боб', phone: '+1 555 0100', source: 'manual' });
  crm.addLead({ name: 'Cy', source: 'manual' });

  assert.equal(crm.clients().length, 3, 'same email in another case is one contact; no email is always a new one');
  const ann = crm.clients().find((c) => c.email === 'ann@example.com')!;
  assert.deepEqual([ann.name, ann.company, ann.leads, ann.paid], ['Ann Lee', 'Acme', 2, 950]);
  assert.equal(crm.leads({ q: 'боб' }).length, 1, 'search ignores case in Cyrillic too');
  assert.equal(crm.leads({ client: ann.id }).length, 2);

  // a new deal gets the stage's automatic task, due tomorrow
  assert.deepEqual(crm.tasks(first).map((t) => [t.text, t.due]), [['Связаться с клиентом', day(1)]]);
  assert.equal(crm.lead(first)!.next_due, day(1));
  assert.equal(crm.dueCount(), 0);

  crm.updateLead(first, { amount: 3500, tags: 'vip' });
  assert.equal(crm.move(first, 'proposal'), 'new');
  assert.equal(crm.move(first, 'proposal'), undefined, 'moving to the same stage changes nothing');
  crm.note(first, 'sent quote');
  crm.addTask(first, 'Call back', day(-1));
  assert.equal(crm.dueCount(), 1, 'the overdue task');
  assert.equal(crm.lead(first)!.next_due, day(-1));
  crm.doneTask(crm.tasks(first).find((t) => t.text === 'Call back')!.id);
  assert.deepEqual(crm.events(first).map((e) => [e.kind, e.text]), [['task', 'Call back'], ['note', 'sent quote'], ['status', 'new>proposal'], ['created', 'form']]);
  assert.equal(crm.tasks(first).length, 2, 'tasks of the new and proposal stages stay open');

  crm.setStageTask('won', '', 0);
  crm.move(first, 'won');
  assert.ok(crm.lead(first)!.closed_at);
  assert.equal(crm.tasks(first).length, 2, 'a stage without a rule adds no task');
  const stats = crm.stats();
  assert.deepEqual([stats.count, stats.sum.won, stats.total], [{ new: 2, contacted: 0, proposal: 0, won: 2, lost: 0 }, 4450, 4]);
  assert.deepEqual({ ...crm.report().sources.find((r) => r.source === 'form') }, { source: 'form', n: 1, won: 1, sum: 3500 });

  assert.equal(crm.updateClient(crm.lead(first)!.client_id, { name: 'Ann', email: 'ann@example.com', phone: '', company: '' }), true);
  const bob = crm.clients().find((c) => c.name === 'Боб')!;
  assert.equal(crm.updateClient(bob.id, { name: 'Боб', email: 'ANN@example.com', phone: '', company: '' }), false, 'email of another contact');

  crm.deleteLead(first);
  assert.equal(crm.lead(first), undefined);
  assert.equal(crm.events(first).length, 0, 'the feed goes with the deal');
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
