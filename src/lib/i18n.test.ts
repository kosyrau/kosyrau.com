// The five dictionaries must have the same shape: a key missing in one language is a blank on that language's page.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const load = (l: string) => JSON.parse(readFileSync(new URL(`../i18n/${l}.json`, import.meta.url), 'utf8'));
const shape = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).sort().map(([k, x]) => [k, shape(x)])) : typeof v;

const en = shape(load('en'));
for (const l of ['es', 'de', 'fr', 'ru']) test(`${l}.json has the keys of en.json`, () => assert.deepEqual(shape(load(l)), en));

// each published result on a use case page has its source link in src/data/cases.ts, in the same order
test('every use case proof has a source link', async () => {
  const { cases } = await import('../data/cases.ts');
  const items = load('en').cases.items;
  for (const c of cases) {
    assert.equal(items[c.slug].proof.length, c.proof.length, c.slug);
    for (const p of c.proof) assert.match(p.url, /^https:\/\//, c.slug);
  }
});

test('the use cases intro counts the cases instead of naming a number', () => {
  for (const l of ['en', 'ru', 'es', 'de', 'fr']) for (const k of ['sub', 'homeSub'] as const) assert.match(load(l).cases[k], /^\{n\} /, `${l} ${k}`);
});
