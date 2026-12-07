// The site's icon: the initials VK in the site's face on a tile of ink.
// (The logo itself is live text, src/components/Logo.astro.)
//
//   node scripts/logo.mjs         writes the tab icons in public/
//   node scripts/logo.mjs --test  checks the tile and the .ico container
import { writeFile } from 'node:fs/promises';
import { argv } from 'node:process';
import assert from 'node:assert/strict';

const INK = '#062b8a', PAPER = '#e6dbc7'; // the day theme's two colours (src/styles/global.css)
// V and K as Geist draws them: its outlines at weight 400, 1000 units to the em, y up, the K one V's advance (667) on.
// shortcut: the bold is that outline with a stroke round it, not the font's own bold (the font tools here cannot
// read a weight out of the variable file); take the real outline if the icon is ever shown larger than a home screen
const VK = 'M277 0L20 710L114 710L334 94L553 710L647 710L390 0Z M759 0L759 710L845 710L845 357L1164 710L1273 710L995 402L1292 0L1187 0L937 338L845 237L845 0Z';
const X0 = 20, X1 = 1292, CAP = 710, BOLD = 48; // the pair from side to side, its height, and the stroke that makes it bold

/** the pair's size on a 100 x 100 tile when it takes the share `k` of the tile's width: [scale, width, height] */
export const fit = (k) => {
  const s = (k * 100) / (X1 - X0 + BOLD);
  return [s, (X1 - X0 + BOLD) * s, (CAP + BOLD) * s];
};
/** VK on an ink tile; `rx` rounds the tile, `k` is the share of its width the letters take */
const tile = (rx, k) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="${rx}" fill="${INK}"/><path fill="${PAPER}" stroke="${PAPER}" stroke-width="${BOLD}" transform="translate(50 50) scale(${fit(k)[0].toFixed(5)} ${(-fit(k)[0]).toFixed(5)}) translate(${-(X0 + X1) / 2} ${-CAP / 2})" d="${VK}"/></svg>`;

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
  const [, w, h] = fit(0.8);
  assert.ok(Math.abs(w - 80) < 1e-9 && h < w && h > 40, 'the letters take the asked share of the tile and stay inside it');
  const file = ico([{ size: 16, data: Buffer.from('ab') }, { size: 32, data: Buffer.from('cde') }]);
  assert.deepEqual([file.readUInt16LE(2), file.readUInt16LE(4), file.readUInt32LE(6 + 8), file.readUInt32LE(6 + 12), file.readUInt32LE(22 + 12), file.length], [1, 2, 2, 38, 40, 43]);
  console.log('logo: ok');
} else {
  const { default: sharp } = await import('sharp');
  const png = (svg, size) => sharp(Buffer.from(svg), { density: (72 * size * 2) / 100 }).resize(size, size).png().toBuffer();
  const root = new URL('..', import.meta.url);
  await writeFile(new URL('public/favicon.svg', root), tile(22, 0.8) + '\n');
  await writeFile(new URL('public/favicon.ico', root), ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(tile(22, 0.8), size) })))));
  // a phone rounds the corners itself and wants more room around the letters
  await writeFile(new URL('public/apple-touch-icon.png', root), await png(tile(0, 0.62), 180));
  console.log('logo: public/favicon.svg, favicon.ico, apple-touch-icon.png');
}
