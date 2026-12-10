// Run: pnpm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createStore } from './db.ts';
import { hear } from './chat.ts';
import { QUIZ, answersOf, briefOf, fitOf, saveQuiz, scoreOf, temperatureOf, FIELDS, type Answers } from './quiz.ts';

const a = (over: Partial<Answers> = {}): Answers => ({ business: 'service', goal: 'leads', hours: '15-40', team: '6-20', budget: '3.5-8k', start: 'now', details: '', ...over });

test('only the quiz’s own options pass; the visitor’s words are cut and flattened', () => {
  assert.deepEqual(answersOf({ ...a(), details: '  calls\n  by phone ', extra: 'x' }), a({ details: 'calls by phone' }));
  assert.equal(answersOf({ ...a(), goal: 'hack' }), null);
  assert.equal(answersOf({ ...a(), budget: undefined }), null);
  assert.equal(answersOf({ ...a(), team: 'toString' }), null); // an inherited name is not an option
  assert.equal(answersOf('x'), null);
  assert.equal(answersOf({ ...a(), details: 'y'.repeat(900) })!.details.length, 400);
});

test('score and temperature: ready and sizeable is hot, exploring with no budget is cold', () => {
  assert.equal(scoreOf(a({ hours: '40+', team: '100+', budget: '25k+' })), 100);
  assert.equal(temperatureOf(scoreOf(a())), 'Hot'); // 5 + 18 + 12 + 25 + 30
  assert.equal(temperatureOf(scoreOf(a({ start: 'soon', budget: 'unknown', team: '2-5' }))), 'Warm');
  assert.equal(temperatureOf(scoreOf(a({ goal: 'unsure', hours: 'lt5', team: '1', budget: 'lt1k', start: 'exploring' }))), 'Cold');
});

test('the service that fits follows the task and the budget, with the case that has verified figures', () => {
  assert.deepEqual(fitOf(a()), { service: 'automation', pack: 'lead-agent', project: 'boosted-movers' });
  assert.deepEqual(fitOf(a({ goal: 'docs', budget: 'unknown' })), { service: 'audit', pack: 'documents', project: 'belcert' });
  assert.equal(fitOf(a({ goal: 'reports', budget: 'lt1k' })).service, 'consult');
  assert.deepEqual(fitOf(a({ goal: 'build', budget: '8-25k' })), { service: 'product', project: 'master-wang' });
  assert.equal(fitOf(a({ goal: 'build', budget: '1-3.5k' })).service, 'consult');
  assert.deepEqual(fitOf(a({ goal: 'growth' })), { service: 'growth' }); // no case with verified growth figures
  assert.equal(fitOf(a({ goal: 'unsure' })).service, 'audit');
  // a hidden service or case is not named to the model
  const brief = briefOf(a(), new Set(['automation', 'boosted-movers']));
  assert.ok(!brief.includes('"automation"') && !brief.includes('boosted-movers') && brief.includes('no case with verified figures'));
});

test('the quiz fills the deal’s fields, creating them once with their kinds', () => {
  const store = createStore(':memory:');
  store.addField('Budget', 'list', 'Small, Big'); // a field of the same name already there is reused
  const { id } = hear(store, { text: 'Quiz', lang: 'en', page: '/' });
  assert.equal(saveQuiz(store, id, a({ details: 'Excel' }), '2026-12-10'), 90);
  saveQuiz(store, id, a({ budget: '8-25k' }), '2026-12-11');
  const fields = store.fields();
  assert.equal(fields.length, FIELDS.length);
  assert.deepEqual(fields.filter((f) => f.name === 'Lead score').map((f) => f.kind), ['number']);
  const lead = store.lead(id)!;
  const by = Object.fromEntries(fields.map((f) => [f.name, JSON.parse(lead.extra)[f.id]]));
  assert.deepEqual(
    [by['Business type'], by['Main task'], by.Budget, by['Lead score'], by['Lead temperature'], by['Recommended service'], by['Quiz completed'], by['Task in their words']],
    ['Service business (calls and bookings)', 'Answer every lead fast', '$8k–25k', '95', 'Hot', 'Automation Sprint', '2026-12-11', ''],
  );
  assert.equal(lead.tags, 'quiz');
  // every option of a list field survives the CRM's comma-separated options
  for (const f of FIELDS.filter((x) => x.kind === 'list')) assert.ok(!Object.values(f.key in QUIZ ? QUIZ[f.key as keyof typeof QUIZ].options : {}).some((o) => o.includes(',')), f.name);
});
