// Prints a blog article's pictures from the two sheets drawn for it:
//   design/art/blog-src/<slug>/cover.png   one wide engraving          -> src/content/blog/<slug>/cover.webp
//   design/art/blog-src/<slug>/sheet.png   four vignettes, 2 by 2      -> src/content/blog/<slug>/1.webp ... 4.webp
// The sheets are large and stay out of the repository (.gitignore); the prints are what the site uses.
//
//   node scripts/blog-art.mjs <slug> [<slug> ...]
//
// Both sheets are drawn in ChatGPT, one conversation per article, with these two requests:
//   cover: Create an image, wide 3:2 landscape format. A classical 19th-century steel engraving, black ink on a pure white
//          background, fine parallel hatching and cross-hatching, greyscale only, strong contrast. Subject: <scene>. The scene
//          sits in the lower two thirds of the picture; the upper third is plain empty white. No colour, no text, no letters,
//          no numbers, no borders, no frames, no signature. Clean and detailed.
//   sheet: Create an image, wide 3:2 landscape format. A sheet of four separate small illustrations in the same style: <the
//          same style>. The four are arranged in a neat 2 by 2 grid with wide empty white margins between them and around
//          them; each one is a vignette with no background, centred in its own equal cell, drawn at a similar size, and
//          nothing crosses from one cell into another. Top left: <object>. Top right: <object>. Bottom left: <object>.
//          Bottom right: <object>. No colour, no text, no letters, no numbers, no borders, no frames, no signature. No dividing lines.
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';

/** The emptiest line of the sheet's middle band: where the gutter between two vignettes runs.
 *  ink: darkness summed per column (or row). Returns [position, darkness there]. */
export const gutter = (ink) => {
  let at = ink.length >> 1;
  for (let i = Math.round(ink.length * 0.35); i < ink.length * 0.65; i++) if (ink[i] < ink[at]) at = i;
  return [at, ink[at]];
};

if (process.argv.includes('--test')) {
  const { default: assert } = await import('node:assert/strict');
  assert.deepEqual(gutter([9, 9, 9, 9, 0, 9, 9, 9, 9, 9]), [4, 0], 'the gutter is the empty line, not the exact middle');
  assert.deepEqual(gutter([0, 9, 9, 9, 9, 3, 9, 9, 9, 0]), [5, 3], 'only the middle band is searched');
  console.log('blog-art.mjs: ok');
} else {
  const print = (src, out, ...more) => execFileSync('node', ['scripts/art.mjs', src, out, '--line', ...more], { stdio: 'inherit' });
  for (const slug of process.argv.slice(2)) {
    const src = `design/art/blog-src/${slug}`, out = `src/content/blog/${slug}`;
    print(`${src}/cover.png`, `${out}/cover.webp`, '--width', '1536');
    const { data, info } = await sharp(`${src}/sheet.png`).flatten({ background: '#fff' }).greyscale().raw().toBuffer({ resolveWithObject: true });
    const { width: w, height: h } = info, cols = new Float64Array(w), rows = new Float64Array(h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) (cols[x] += 255 - data[y * w + x]), (rows[y] += 255 - data[y * w + x]);
    const [cx, inkX] = gutter(cols), [cy, inkY] = gutter(rows);
    // a clean gutter is white from edge to edge; ink on it means two vignettes touch and the cut goes through one
    if (inkX / h > 4 || inkY / w > 4) console.warn(`${slug}: the vignettes of sheet.png are not apart (ink on the gutter: ${(inkX / h).toFixed(1)} / ${(inkY / w).toFixed(1)}), look at the cuts`);
    for (let i = 0; i < 4; i++) {
      const left = i % 2 ? cx : 0, top = i > 1 ? cy : 0, cell = `${src}/${i + 1}.png`;
      // the vignette alone, with a little paper round it for the print's body to end on
      // (cut first, trim after: in one pipeline sharp trims the whole sheet before it cuts)
      const quarter = await sharp(`${src}/sheet.png`).flatten({ background: '#fff' }).extract({ left, top, width: i % 2 ? w - cx : cx, height: i > 1 ? h - cy : cy }).png().toBuffer();
      await sharp(quarter).trim({ background: '#fff', threshold: 24 }).extend({ top: 12, bottom: 12, left: 12, right: 12, background: '#fff' }).png().toFile(cell);
      print(cell, `${out}/${i + 1}.webp`, '--around');
    }
  }
}
