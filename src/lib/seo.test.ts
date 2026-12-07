import { test } from 'node:test';
import assert from 'node:assert/strict';
import { faq, fit } from './seo.ts';

test('faq: question headings with their answers as plain text, nothing else', () => {
  const md = '## Common questions\n\n### Is it *free*?\n\nYes, see [the price list](https://x.test/p).\n\nSecond `line`.\n\n### Not a question\n\nSkipped.\n\n### And this?\n\nLast.\n\n## The next step\n\nBye.';
  assert.deepEqual(faq(md), [
    { q: 'Is it free?', a: 'Yes, see the price list. Second line.' },
    { q: 'And this?', a: 'Last.' },
  ]);
  assert.deepEqual(faq('No headings here.'), []);
});

test('fit: a long description ends with its last whole sentence, or at a word', () => {
  assert.equal(fit('Short one.'), 'Short one.');
  assert.equal(fit('First sentence here. Second sentence here. Third one is cut.', 45), 'First sentence here. Second sentence here.');
  assert.equal(fit('One long sentence without any full stop that runs on and on', 30), 'One long sentence without…');
});
