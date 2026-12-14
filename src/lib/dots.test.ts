import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cells } from './dots.ts';

const px = (n: number, [r, g, b, a]: number[]) => Uint8Array.from({ length: n * 4 }, (_, i) => [r, g, b, a][i % 4]);

test('dots: empty paper gives none, solid ink a dot in every cell by day and none at night', () => {
  assert.equal(cells(px(64, [0, 0, 0, 0]), 8, 8).length, 0);
  assert.equal(cells(px(64, [0, 0, 0, 255]), 8, 8).length, 64);
  assert.equal(cells(px(64, [0, 0, 0, 255]), 8, 8, true).length, 0);
  for (const d of cells(px(64, [0, 0, 0, 255]), 8, 8)) assert.ok(d.x < 8 && d.y < 8 && d.v === 1);
});

test('dots: a ramp from paper to ink is stretched to its own range and dithered in between', () => {
  // 16 columns from white to black, 4 rows
  const ramp = Uint8Array.from({ length: 64 * 4 }, (_, i) => (i % 4 === 3 ? 255 : 255 - ((i >> 2) % 16) * 17));
  const day = cells(ramp, 16, 4), night = cells(ramp, 16, 4, true);
  const left = (ds: { x: number }[]) => ds.filter((d) => d.x < 8).length;
  assert.ok(left(day) < day.length / 2, 'by day the dots gather on the dark side');
  assert.ok(left(night) > night.length / 2, 'at night on the light side');
  assert.ok(day.length > 16 && day.length < 48, String(day.length));
});
