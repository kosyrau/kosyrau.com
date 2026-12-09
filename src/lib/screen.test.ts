// Run: pnpm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PERIOD, PRINT_W, grid, stepFor } from './screen.ts';

// the print's own screen (scripts/art.mjs): ink peaks where both cosines are 1
const peak = (x: number, y: number) => { const k = (Math.PI * 2) / (PERIOD * Math.SQRT2); return (Math.cos((x + y) * k) + Math.cos((x - y) * k)) / 2; };

test('the dots sit on the print\'s own dots, a whole number of periods apart', () => {
  for (const w of [390, 640, 1120, PRINT_W]) {
    const step = stepFor(w), { pts } = grid(w, w * 0.625, step), s = PRINT_W / w;
    for (let k = 0; k < pts.length; k += 40) assert.ok(peak(pts[k] * s, pts[k + 1] * s) > 0.999, `w ${w}: dot ${k / 2} off the print's grid`);
    const gap = (step * PERIOD * w) / PRINT_W;
    assert.ok(gap > 6 && gap < 13, `w ${w}: dots ${gap.toFixed(1)}px apart`);
  }
});

test('the dots cover the whole box', () => {
  const { d, pts } = grid(400, 250, stepFor(400));
  const xs = pts.filter((_, i) => i % 2 === 0), ys = pts.filter((_, i) => i % 2 === 1);
  assert.ok(Math.min(...xs) <= 0 && Math.max(...xs) >= 400 - d && Math.min(...ys) <= 0 && Math.max(...ys) >= 250 - d);
});
