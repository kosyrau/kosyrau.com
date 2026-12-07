// The site's mark: a bold K under a printer's screen turned 45 degrees. Each dot is as large as the K covers its
// cell, so the letter is made of the same dots as the prints and the portrait.
//
//   node scripts/logo.mjs         writes src/assets/logo.svg (the mark, in the page's ink) and the tab icons in public/
//   node scripts/logo.mjs --test  checks the screen and the .ico container
import { writeFile } from 'node:fs/promises';
import { argv } from 'node:process';
import assert from 'node:assert/strict';

const BOX = 28; // the mark is drawn in a 28 x 28 box
const INK = '#062b8a', PAPER = '#e6dbc7'; // the day theme's two colours (src/styles/global.css)
// the K: stem, upper arm, lower arm
const K = [[5, 3], [10.6, 3], [10.6, 11.6], [18.4, 3], [25.2, 3], [15.6, 13.4], [25.6, 25], [18.8, 25], [11.9, 16.6], [10.6, 18], [10.6, 25], [5, 25]];

/** is the point inside the polygon (even-odd rule) */
export const inside = (x, y, p = K) => {
  let c = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xi, yi] = p[i], [xj, yj] = p[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};

/** The screen: dots [x, y, r] on a grid turned 45 degrees, `pitch` apart along a row. A dot grows from `rmin`
 *  (bare paper; 0 leaves it out) to `rmax` (inside the K) with the share of its cell the K covers. */
export const screen = (pitch = 3.5, rmax = 1.5, rmin = 0.28) => {
  const n = Math.round(BOX / pitch), pad = (BOX - n * pitch) / 2, dots = [];
  for (let j = 0; j <= n * 2; j++)
    for (let i = 0; i <= n; i++) {
      const x = (i + (j % 2) / 2) * pitch + pad, y = (j * pitch) / 2 + pad;
      if (x < 1 || x > BOX - 1 || y < 1 || y > BOX - 1) continue;
      let hit = 0, all = 0;
      // the cell is a diamond around the dot: 25 samples of it
      for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) if (Math.abs(a) + Math.abs(b) <= 3) (all++, (hit += inside(x + (a * pitch) / 6, y + (b * pitch) / 6)));
      const r = rmin + (rmax - rmin) * Math.sqrt(hit / all);
      if (r > 0) dots.push([x, y, r].map((v) => +v.toFixed(2)));
    }
  return dots;
};

const circles = (dots) => dots.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');
/** the K alone on an ink tile, its dots grown until they join: at a browser tab's 16 pixels the paper's dots and the
 *  gaps would be noise. `rx` rounds the tile, `k` scales the letter. */
const tile = (rx, k) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${BOX} ${BOX}"><rect width="${BOX}" height="${BOX}" rx="${rx}" fill="${INK}"/><g fill="${PAPER}" transform="translate(${BOX / 2} ${BOX / 2}) scale(${k}) translate(${-BOX / 2} ${-BOX / 2})">${circles(screen(3.5, 1.85, 0))}</g></svg>`;

/** A .ico file holding PNG pictures (every browser that still asks for /favicon.ico reads those). */
export const ico = (pngs) => {
  const head = Buffer.alloc(6 + 16 * pngs.length);
  head.writeUInt16LE(1, 2); // 1 = icon
  head.writeUInt16LE(pngs.length, 4);
  let at = head.length;
  pngs.forEach(({ size, data }, i) => {
    const e = 6 + 16 * i;
    head.writeUInt8(size % 256, e); // width and height: 0 stands for 256
    head.writeUInt8(size % 256, e + 1);
    head.writeUInt16LE(1, e + 4); // colour planes
    head.writeUInt16LE(32, e + 6); // bits per pixel
    head.writeUInt32LE(data.length, e + 8);
    head.writeUInt32LE(at, e + 12);
    at += data.length;
  });
  return Buffer.concat([head, ...pngs.map((p) => p.data)]);
};

if (argv.includes('--test')) {
  const dots = screen(), at = (x, y) => dots.reduce((a, d) => (Math.hypot(d[0] - x, d[1] - y) < Math.hypot(a[0] - x, a[1] - y) ? d : a));
  assert.equal(at(7.8, 14)[2], 1.5, 'a dot in the stem is full');
  assert.equal(at(24, 14)[2], 0.28, 'a dot between the arms is bare paper');
  assert.ok(dots.every(([x, y, r]) => x - r >= 0 && x + r <= BOX && y - r >= 0 && y + r <= BOX), 'no dot leaves the box');
  assert.ok(screen(3.5, 1.85, 0).length < dots.length, 'bare paper is left out of the tile');
  const file = ico([{ size: 16, data: Buffer.from('ab') }, { size: 32, data: Buffer.from('cde') }]);
  assert.deepEqual([file.readUInt16LE(2), file.readUInt16LE(4), file.readUInt32LE(6 + 8), file.readUInt32LE(6 + 12), file.readUInt32LE(22 + 12), file.length], [1, 2, 2, 38, 40, 43]);
  console.log('logo: ok');
} else {
  const { default: sharp } = await import('sharp');
  const png = (svg, size) => sharp(Buffer.from(svg), { density: 72 * (size / BOX) * 2 }).resize(size, size).png().toBuffer();
  const root = new URL('..', import.meta.url);
  await writeFile(new URL('src/assets/logo.svg', root), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${BOX} ${BOX}" fill="currentColor">${circles(screen())}</svg>\n`);
  await writeFile(new URL('public/favicon.svg', root), tile(6.4, 0.9) + '\n');
  await writeFile(new URL('public/favicon.ico', root), ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(tile(6.4, 0.9), size) })))));
  // a phone rounds the corners itself and wants more room around the letter
  await writeFile(new URL('public/apple-touch-icon.png', root), await png(tile(0, 0.72), 180));
  console.log('logo: src/assets/logo.svg, public/favicon.svg, favicon.ico, apple-touch-icon.png');
}
