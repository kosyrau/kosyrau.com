// Run: pnpm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createStore } from './db.ts';
import { DEFAULT_ROLE, DEFAULT_RULES, FIXED_RULE, WIDGETS, clean, consultantPrompt, consultantTools, fromForm, publicSettings, saveSettings, settings, type Shown } from './assistant.ts';

const all: Shown = { cards: { service: ['consult', 'audit'], plan: ['care'], project: ['belcert'] }, calc: ['consult', 'audit', 'care'], sliders: ['hours', 'team'], booking: 'me/30min' };
const names = (s = clean({}), ids = all) => consultantTools(s, ids).map((t) => t.name);
const known = ['consult', 'audit', 'care', 'flow', 'belcert', 'vernu'];

test('AI Command Center settings: defaults, saving, and anything broken falls back', () => {
  const store = createStore(':memory:');
  const d = settings(store);
  assert.deepEqual([d.on, d.model, d.effort, d.role, d.rules, d.starters, d.calc, d.hidden], [true, 'claude-opus-5-5', 'low', DEFAULT_ROLE, DEFAULT_RULES, true, { hours: 10, rate: 25 }, []]);
  assert.ok(WIDGETS.every((w) => d.widgets[w.id].on && d.widgets[w.id].when === w.when));

  saveSettings(store, { ...d, on: false, model: 'claude-haiku-5-5', effort: 'high', rules: '- Be brief.', widgets: { ...d.widgets, booking: { on: false, when: d.widgets.booking.when }, cards: { on: true, when: 'only for prices' } }, calc: { hours: 500, rate: 23 }, hidden: ['audit', 'belcert', 'belcert', '../x'] });
  const s = settings(store);
  assert.deepEqual([s.on, s.model, s.effort, s.role, s.rules], [false, 'claude-haiku-5-5', 'high', DEFAULT_ROLE, '- Be brief.']);
  assert.deepEqual([s.widgets.booking.on, s.widgets.cards.when, s.widgets.form.on], [false, 'only for prices', true]);
  assert.deepEqual(s.calc, { hours: 80, rate: 25 }); // clamped; the rate slider moves in fives
  assert.deepEqual(s.hidden, ['audit', 'belcert']);
  // texts left at their default are not stored: a better default in the code still reaches the site
  const raw = JSON.parse(store.kv('assistant')!);
  assert.deepEqual([raw.role, raw.widgets.booking.when, raw.rules], [undefined, undefined, '- Be brief.']);

  store.setKv('assistant', '{not json');
  assert.deepEqual(settings(store), clean({}));
  assert.deepEqual([clean({ model: 'gpt-5', effort: 'max', role: '   ' }).model, clean({ effort: 'max' }).effort, clean({ role: '   ' }).role], ['claude-opus-5-5', 'low', DEFAULT_ROLE]);
});

test('the CRM form: unticked boxes switch off, unticked items are hidden, a reset puts the default text back', () => {
  const f = new FormData();
  for (const [k, v] of Object.entries({ model: 'claude-sonnet-5-5', effort: 'medium', role: 'You sell.', rules: 'Short.', 'w.cards': '1', 'when.cards': 'always', hours: '12', rate: '40' })) f.append(k, v);
  for (const id of ['consult', 'care', 'belcert']) f.append('show', id);
  const s = fromForm(f, known);
  assert.deepEqual([s.on, s.starters, s.model, s.effort, s.role, s.rules], [false, false, 'claude-sonnet-5-5', 'medium', 'You sell.', 'Short.']);
  assert.deepEqual(WIDGETS.filter((w) => s.widgets[w.id].on).map((w) => w.id), ['cards']);
  assert.equal(s.widgets.cards.when, 'always');
  assert.deepEqual(s.calc, { hours: 12, rate: 40 });
  assert.deepEqual(s.hidden, ['audit', 'flow', 'vernu']);
  f.set('reset', 'role');
  f.set('when.form', 'never');
  assert.equal(fromForm(f, known).role, DEFAULT_ROLE);
  f.set('reset', 'when.cards');
  assert.equal(fromForm(f, known).widgets.cards.when, WIDGETS[0].when);
});

test('the site follows the settings: tools only for widgets that are on, only the items that are shown', () => {
  assert.deepEqual(names(), ['show_cards', 'show_form', 'show_booking', 'show_calculator', 'show_checklist', 'ask_number', 'suggest', 'show_quiz']);
  const d = clean({});
  const off = (...ids: string[]) => clean({ widgets: Object.fromEntries(ids.map((id) => [id, { on: false }])) });
  assert.deepEqual(names(off('booking', 'suggest', 'slider')), ['show_cards', 'show_form', 'show_calculator', 'show_checklist', 'show_quiz']);
  // nothing left to show: the tool goes, rather than an empty list the model could not fill
  assert.ok(!names(d, { ...all, booking: '' }).includes('show_booking'));
  assert.ok(!names(d, { ...all, calc: [] }).includes('show_calculator'));
  assert.ok(!names(d, { ...all, cards: { service: [], plan: [], project: [] } }).includes('show_cards'));
  // a kind with nothing shown is not offered, and hidden ids are in no list
  const cards = consultantTools(d, { ...all, cards: { service: ['consult'], plan: [], project: ['belcert'] } })[0].input_schema.properties as any;
  assert.deepEqual([cards.kind.enum, cards.ids.items.enum], [['service', 'project'], ['consult', 'belcert']]);
  const form = consultantTools(d, all).find((t) => t.name === 'show_form')!.input_schema.properties as any;
  assert.deepEqual(form.service.enum, ['none', 'consult', 'audit', 'care']);

  // the prompt: the owner's role and rules, the fixed rule after them, a line for each tool sent and nothing for the rest
  const s = clean({ role: 'You are R.', rules: '- Rule one.', widgets: { cards: { when: 'when C.' } } });
  const p = consultantPrompt(s, 'KNOW', 'Reply in English.', ['show_cards', 'suggest']);
  assert.ok(p.startsWith('You are R.\n\n<knowledge>\nKNOW\n</knowledge>\n\nRules:\n- Rule one.\n' + FIXED_RULE));
  assert.match(p, /- show_cards: when C\.\n- suggest: with most answers/);
  assert.ok(!p.includes('show_booking') && !p.includes('from the calculator or the checklist') && p.endsWith('Reply in English.'));
  assert.match(consultantPrompt(s, 'K', 'S', ['show_checklist']), /from the calculator or the checklist/);
  assert.ok(!consultantPrompt(s, 'K', 'S', []).includes('The chat can show more than text'));

  // what every page gets: a chat switched off shows nothing; the calendar needs its widget and a Cal.com event
  assert.deepEqual(publicSettings(d, 'me/30min'), { on: true, starters: true, quiz: true, booking: true, cal: 'me/30min' });
  assert.deepEqual(publicSettings(clean({ on: false }), 'me/30min'), { on: false, starters: false, quiz: false, booking: false, cal: 'me/30min' });
  assert.deepEqual(publicSettings(off('booking'), 'me/30min').booking, false);
  assert.deepEqual(publicSettings(d, '').booking, false);
});

test('own greeting and starter questions per language, and the Cal.com event chosen in the CRM', () => {
  const s = clean({ texts: { en: { hello: '  Hi\n  there ', starters: ['A', '', ' B ', 'C', 'D', 'E'] }, ru: { hello: '' }, '../x': { hello: 'no' } }, cal: 'https://cal.com/me/intro' });
  assert.deepEqual(s.texts, { en: { hello: 'Hi there', starters: ['A', '', 'B'] } }); // an empty question keeps its place: the translation shows there
  assert.equal(s.cal, 'me/intro');
  assert.deepEqual([clean({ cal: 'javascript:alert(1)' }).cal, clean({ cal: 'me' }).cal, clean({ cal: 'me/30 min' }).cal], ['', '', '']);
  // a page gets its own language's words, and the event that replaces the one in the code
  assert.deepEqual(publicSettings(s, 'site/30min', 'en'), { on: true, starters: true, quiz: true, booking: true, cal: 'me/intro', hello: 'Hi there', questions: ['A', '', 'B'] });
  assert.deepEqual(publicSettings(s, 'site/30min', 'de'), { on: true, starters: true, quiz: true, booking: true, cal: 'me/intro' });
  assert.equal(publicSettings(clean({}), 'site/30min').cal, 'site/30min');

  const f = new FormData();
  f.set('hello.de', 'Hallo!');
  for (const q of ['Was kostet das?', '', '']) f.append('starter.de', q);
  f.set('cal', 'me/15min');
  const got = fromForm(f, []);
  assert.deepEqual([got.texts, got.cal], [{ de: { hello: 'Hallo!', starters: ['Was kostet das?', '', ''] } }, 'me/15min']);
});
