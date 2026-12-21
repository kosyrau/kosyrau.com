import assert from 'node:assert/strict';
import test from 'node:test';
import { count, isHit, sectionOf, tally } from './hits.ts';

test('visits are counted by day and by section of the site, whatever the language', () => {
  assert.equal(sectionOf('/'), 'home');
  assert.equal(sectionOf('/ru'), 'home');
  assert.equal(sectionOf('/de/work/belcert'), 'work');
  assert.equal(sectionOf('/<script>'), 'other');
  assert.ok(isHit('visit') && !isHit('constructor') && !isHit(3));

  const kv = new Map<string, string>();
  const store = { kv: (k: string) => kv.get(k), setKv: (k: string, v: string) => void kv.set(k, v) } as unknown as Parameters<typeof count>[0];
  count(store, '2026-12-20', 'visit', '/');
  count(store, '2026-12-21', 'visit', '/ru');
  count(store, '2026-12-21', 'sent', '/contact');
  assert.deepEqual(tally(store, ['2026-12-20', '2026-12-21', '2026-12-22']), { home: { visit: 2 }, contact: { sent: 1 } });
});
