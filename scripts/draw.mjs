// The edge a picture is drawn in with (the data-draw rules in src/styles/global.css): a band, solid at the top and
// empty at the bottom, that crumbles in between into specks and ragged tongues, like ink catching the paper.
// It repeats from side to side, so its left and right edges meet.
//
//   node scripts/draw.mjs         writes public/art/draw.png
//   node scripts/draw.mjs --test  checks the band
import sharp from 'sharp';
import assert from 'node:assert/strict';
import { argv } from 'node:process';

const W = 768, H = 384, CELL = 24; // the band, and the size of its tongues

/** alpha of the band, row by row: 255 where ink has reached the paper */
export const band = (seed = 7) => {
  let s = seed; // mulberry32: the same band on every run
  const rnd = () => {
    let t = (s = (s + 0x6d2b79f5) | 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const ease = (t) => t * t * (3 - 2 * t);
  // smooth noise in cells of `c` px that wraps from side to side; two sizes, so no grid shows
  const noise = (c) => {
    const gw = W / c, grid = Array.from({ length: gw * (Math.ceil(H / c) + 1) }, rnd);
    const at = (i, j) => grid[j * gw + (i % gw)];
    return (x, y) => {
      const i = Math.floor(x / c), j = Math.floor(y / c), u = ease(x / c - i), v = ease(y / c - j);
      return (at(i, j) * (1 - u) + at(i + 1, j) * u) * (1 - v) + (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u) * v;
    };
  };
  const big = noise(CELL * 2), small = noise(CELL * 2 / 3);
  const out = Buffer.alloc(W * H);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const smooth = 0.6 * big(x, y) + 0.4 * small(x, y);
      const ink = 1 - y / (H - 1) + 0.45 * (smooth - 0.5) + 0.3 * (rnd() - 0.5);
      out[y * W + x] = ink > 0.5 ? 255 : 0;
    }
  return out;
};

if (argv.includes('--test')) {
  const a = band();
  assert.ok(a.subarray(0, W).every((v) => v === 255), 'the top row is solid');
  assert.ok(a.subarray(W * (H - 1)).every((v) => v === 0), 'the bottom row is empty');
  const half = a.subarray(W * (H / 2), W * (H / 2 + 1)).filter(Boolean).length / W;
  assert.ok(half > 0.3 && half < 0.7, 'halfway down, about half is inked');
  console.log('draw: ok');
} else {
  const a = band();
  const rgba = Buffer.alloc(W * H * 4);
  for (let p = 0; p < W * H; p++) rgba[p * 4 + 3] = a[p];
  await sharp(rgba, { raw: { width: W, height: H, channels: 4 } }).png({ palette: true, colours: 2, compressionLevel: 9 }).toFile('public/art/draw.png');
  console.log('public/art/draw.png');
}
