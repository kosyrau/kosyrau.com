// Run: pnpm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createStore } from './db.ts';
import { toBlock, hear, chatDeal, chatToken, type Catalog } from './chat.ts';

const card = (title: string, price = '') => ({ title, text: `${title} in a line`, price, href: `/x/${title}`, cta: 'Open' });
const cat: Catalog = {
  cards: { service: { audit: card('Audit', '$950'), consult: card('Session', '$150') }, plan: { care: card('Care', '$500 per month') }, project: { belcert: card('Belcert BY') } },
  sliders: { hours: { label: 'Hours a week', min: 1, max: 60, step: 1, value: 10 } },
  calc: { items: [{ id: 'audit', title: 'Audit', price: 950, from: false, monthly: false }, { id: 'care', title: 'Care', price: 500, from: false, monthly: true }], start: { hours: 10, rate: 25 }, text: {} },
  leaks: { tasks: [{ text: 'Reports', hours: [2, 5], fit: 'automation' }], fits: {}, text: {} },
  booking: 'me/30min',
};

test('chat blocks: the model names things, the site data fills them, anything else is dropped', () => {
  // cards: known ids of the named kind, once each, four at most; the price is the catalogue's, whatever the model sends
  assert.deepEqual(toBlock('show_cards', { kind: 'service', ids: ['audit', 'care', 'audit', 'nope', 'consult'], price: '$1' }, cat), {
    type: 'cards',
    items: [cat.cards.service.audit, cat.cards.service.consult],
    note: '[cards shown: Audit, Session]',
  });
  assert.equal(toBlock('show_cards', { kind: 'service', ids: ['care'] }, cat), null); // a plan is not a service
  assert.equal(toBlock('show_cards', { kind: 'constructor', ids: ['audit'] }, cat), null);
  assert.equal(toBlock('show_cards', { kind: 'service', ids: 'audit' }, cat), null);
  assert.equal(toBlock('show_cards', { kind: 'service', ids: ['toString', '__proto__'] }, cat), null);
  assert.equal(toBlock('show_cards', null, cat), null);

  // the form: a service or a plan of the site, else none; the prefilled text is one trimmed line of bounded length
  assert.deepEqual(toBlock('show_form', { service: 'care', need: '  A call\nabout   invoices ' }, cat), { type: 'form', service: 'care', need: 'A call about invoices', note: '[request form shown]' });
  const form = toBlock('show_form', { service: 'belcert', need: 'x'.repeat(900) }, cat);
  assert.ok(form?.type === 'form' && form.service === '' && form.need.length === 400);
  assert.deepEqual(toBlock('show_form', {}, cat), { type: 'form', service: '', need: '', note: '[request form shown]' });

  // the slider: only a topic the site has; its range is the site's
  assert.deepEqual(toBlock('ask_number', { topic: 'hours', max: 9000 }, cat), { type: 'slider', ...cat.sliders.hours, note: '[slider shown: Hours a week]' });
  assert.equal(toBlock('ask_number', { topic: 'salary' }, cat), null);

  // questions to ask next: up to three short distinct lines of text
  assert.deepEqual(toBlock('suggest', { questions: ['How long?', ' How long? ', 7, '', 'What then?', 'And after?', 'One more?'] }, cat), { type: 'suggest', items: ['How long?', 'What then?', 'And after?'], note: '' });
  assert.equal(toBlock('suggest', { questions: [] }, cat), null);
  assert.equal(toBlock('run_shell', { cmd: 'ls' }, cat), null);
});

test('chat tools: the calculator starts with known items ticked, the checklist and the calendar come from the site', () => {
  assert.deepEqual(toBlock('show_calculator', { picked: ['care', 'nope', 'care', 7] }, cat), { type: 'calc', ...cat.calc, picked: ['care'], note: '[cost calculator shown: Care]' });
  assert.deepEqual(toBlock('show_calculator', {}, cat), { type: 'calc', ...cat.calc, picked: [], note: '[cost calculator shown]' });
  // the hours the visitor named start the slider; none or out of range: it starts where the CRM set it
  assert.deepEqual(toBlock('show_calculator', { picked: ['care'], hours: 15 }, cat), { type: 'calc', ...cat.calc, start: { ...cat.calc.start, hours: 15 }, picked: ['care'], note: '[cost calculator shown: Care, 15 h a week]' });
  for (const hours of [0, 81, 2.5, '15']) assert.deepEqual(toBlock('show_calculator', { picked: [], hours }, cat), { type: 'calc', ...cat.calc, picked: [], note: '[cost calculator shown]' });
  assert.deepEqual(toBlock('show_checklist', {}, cat), { type: 'leaks', ...cat.leaks, note: '[hours checklist shown]' });
  assert.deepEqual(toBlock('show_booking', {}, cat), { type: 'booking', link: 'me/30min', note: '[booking calendar shown]' });
  assert.equal(toBlock('show_booking', {}, { ...cat, booking: '' }), null); // no calendar: the model is told it was not shown
});

test('a chat dialog is a deal: the first message opens it, the token continues it, the form gives it a contact', async () => {
  const store = createStore(':memory:');
  const first = hear(store, { text: 'What does an audit cost?', lang: 'en', page: '/services' });
  assert.equal(first.fresh, true);
  const deal = store.lead(first.id)!;
  assert.deepEqual([deal.source, deal.lang, deal.message, deal.email, deal.waiting_at, deal.status], ['chat', 'en', 'What does an audit cost?', null, null, 'chat']);
  // without a contact it waits outside the pipeline: no stage, no rules, not counted as a message to answer
  await store.runRules(async () => '');
  assert.deepEqual([store.leads().length, store.tasks(first.id).length, store.waitingCount()], [0, 0, 0]);

  // the consultant's answer is in the feed and does not mark the dialog as answered by the owner
  store.say(first.id, 'chat_bot', 'It costs $950.\n[cards shown: AI Business Audit]');
  assert.equal(store.lead(first.id)!.waiting_at, null, 'the consultant answers it: nobody waits');

  // the same browser goes on in the same deal; a forged token, another deal's signature or a non-chat deal starts a new one
  const next = hear(store, { token: first.token, text: 'Book a call', lang: 'en', page: '/services' });
  assert.deepEqual([next.id, next.fresh, next.token], [first.id, false, first.token]);
  const formDeal = store.addLead({ name: 'Ann', email: 'ann@example.com', message: 'hi', source: 'form' });
  assert.equal(chatDeal(store, chatToken(store, formDeal)), undefined);
  assert.equal(chatDeal(store, `${first.id}.${first.token.split('.')[1].slice(1)}x`), undefined);
  assert.equal(chatDeal(store, `${formDeal}.${first.token.split('.')[1]}`), undefined);
  assert.equal(chatDeal(store, undefined), undefined);
  assert.equal(hear(store, { token: 'junk', text: 'Hello', lang: 'ru', page: '/ru' }).fresh, true);

  // the whole dialog reads in the deal's feed, newest first
  assert.deepEqual(
    store.events(first.id).map((e) => [e.kind, e.text]),
    [
      ['chat_in', 'Book a call'],
      ['chat_bot', 'It costs $950.\n[cards shown: AI Business Audit]'],
      ['chat_in', 'What does an audit cost?'],
      ['auto', 'Conversation with the AI consultant · page /services'],
      ['created', 'chat'],
    ],
  );

  // the form in the chat: the same deal, now with a contact, the request text and the service, in the first stage with its rules
  store.identify(first.id, { name: 'Bob', email: 'Bob@Example.com', message: 'A call about invoices', service: 'audit' });
  await store.runRules(async () => '');
  const named = store.lead(first.id)!;
  assert.deepEqual([named.name, named.email, named.message, named.service, named.source, named.status], ['Bob', 'bob@example.com', 'A call about invoices', 'audit', 'chat', 'new']);
  assert.deepEqual(store.clients().map((c) => c.name).sort(), ['Ann', 'Bob'], 'the nameless contact is gone, a chat still without one is not listed');
  assert.deepEqual([store.events(first.id)[0].text, store.tasks(first.id).map((t) => t.text)], ['Website chat → New request', ['Contact the client']]);

  // a visitor who is already a contact: the dialog joins their deals, and their other deals stay theirs
  const again = hear(store, { text: 'Me again', lang: 'en', page: '/', first: JSON.stringify({ ref: 'https://t.co', page: '/blog/a?utm_source=x' }) });
  assert.deepEqual([store.lead(again.id)!.origin, store.lead(again.id)!.landing], ['x', '/blog/a'], 'the dialog keeps where its visitor came from');
  store.identify(again.id, { name: 'Ann B', email: 'ann@example.com', message: 'One more thing' });
  assert.equal(store.lead(again.id)!.client_id, store.lead(formDeal)!.client_id);
  assert.equal(store.lead(formDeal)!.name, 'Ann B');
  // sending the form again with another email moves the dialog only: Ann keeps her email and her first deal
  store.identify(again.id, { name: 'Eve', email: 'eve@example.com', message: 'One more thing' });
  assert.deepEqual([store.lead(formDeal)!.email, store.lead(formDeal)!.name, store.lead(again.id)!.email], ['ann@example.com', 'Ann B', 'eve@example.com']);
});
