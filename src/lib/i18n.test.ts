// The five dictionaries must have the same shape: a key missing in one language is a blank on that language's page.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const load = (l: string) => JSON.parse(readFileSync(new URL(`../i18n/${l}.json`, import.meta.url), 'utf8'));
const shape = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).sort().map(([k, x]) => [k, shape(x)])) : typeof v;

const en = shape(load('en'));
for (const l of ['es', 'de', 'fr', 'ru']) test(`${l}.json has the keys of en.json`, () => assert.deepEqual(shape(load(l)), en));
