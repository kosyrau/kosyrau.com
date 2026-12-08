// Turns any picture into the site's print: black ink on pure white paper, as an engraving's own
// lines (--line), as dots (ordered dither) or, for a photograph, under a printer's screen (--screen). The page shows it in the theme's ink (the #print filter
// in Base.astro and src/styles/art.css), so one file serves the light and the dark theme.
// The file's alpha is the print's body: clear where the paper is empty (the sky, the margin round a
// vignette). By day it does nothing; at night the body is lit and the lines stay dark, so the dark
// theme shows the same picture, not its negative.
//
//   node scripts/art.mjs <in> <out.webp> [--cells 400] [--dot 4] [--contrast 1.15] [--gamma 1] [--invert]
//   node scripts/art.mjs <in> <out.webp> --line [--width 1600] [--contrast 1.6] [--blank x,y,w,h] [--around] [--close 6]
//   node scripts/art.mjs <in> <out.webp> --screen [--width 1600] [--period 8] [--contrast 1.15] [--around] [--close 6] [--fade 60] [--opaque]
//   node scripts/art.mjs <in> <out.webp> --cut [--box x,y,w,h] [--width 200]
//   node scripts/art.mjs <print.webp> <out.webp> --patch x,y,w,h [--quality 82] [--mend cx,cy,x1,y1,x2,y2,...]
//   node scripts/art.mjs --test
//
// --cells   dots across the picture   --dot  size of one dot cell in pixels (out width = cells * dot)
// --gamma   above 1 lightens the mid tones before the dots are laid (a dense engraving needs about 2)
// --invert  for a picture that is light on dark (the ink goes where the picture is light)
// --line    no dots: an engraving or line drawing keeps its own lines; its paper is cleaned to pure white
// --screen  a halftone: round dots --period pixels apart that grow with the tone until they join, so a
//           photograph keeps its whole range (a portrait: cut the figure onto white paper first, then --around)
// --opaque  the whole picture is body, no empty paper (a screenshot of a website: at night it is one lit page)
// --fade    from this % of its height down, the print dissolves into the page, ink and body alike (a bust
//           that the photograph cuts at the chest ends softly instead of on a straight line)
// --blank   with --line: this box of the output is left as empty paper (its subject moves, see --cut)
// --around  the empty paper is on every side of the subject (an icon, a view that runs off the side),
//           not only above it as the sky of a scene is
// --close   gaps in the lines up to twice this many pixels do not let the empty paper in
//           (--line --contrast 1 on a finished print only gives it its body again)
// --cut     a moving detail (a bird, a boat, the balloon): the subject in --box of the source alone,
//           clear around it, trimmed to its own edges; prints where it sits, in % of the picture
// --patch   a piece of a finished print, its pixels untouched (in pixels of the print): water that flows
//           is the print's own strokes sliding over their place (life-flow in src/styles/art.css)
// --mend    with --patch, for a wheel: what lies inside the outline x1,y1,... (the water falling over its lower half)
//           is taken from the other side of the hub cx,cy, so turning the wheel brings round spokes, not water
import sharp from 'sharp';

// 8x8 Bayer matrix: the threshold of each cell, so greys become even dot patterns instead of noise
const BAYER = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21];

/** grey: Uint8Array w*h, 0 = black. Returns Uint8Array w*h of 1 (ink) or 0 (paper). */
export const dither = (grey, w, h) => {
  const ink = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) ink[y * w + x] = grey[y * w + x] < ((BAYER[(y & 7) * 8 + (x & 7)] + 0.5) / 64) * 255 ? 1 : 0;
  return ink;
};

/** A printer's screen: on a grid turned 45 degrees, `period` pixels from dot to dot, each dot grows with the
 *  tone under it; past mid grey the dots join and the paper is what is left between them.
 *  grey: 0 = black. Returns 1 (ink) or 0 (paper) for every pixel. */
export const screen = (grey, w, h, period = 8) => {
  const k = (Math.PI * 2) / (period * Math.SQRT2), ink = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) ink[y * w + x] = +((Math.cos((x + y) * k) + Math.cos((x - y) * k)) / 4 + 0.5 > grey[y * w + x] / 255);
  return ink;
};

/** Each ink cell becomes a square dot with a 1px gap, so neighbours stay separate dots. */
export const dots = (ink, w, h, dot) => {
  const W = w * dot, alpha = new Uint8Array(W * h * dot);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (!ink[y * w + x]) continue;
    for (let dy = 0; dy < dot - 1; dy++) alpha.fill(255, (y * dot + dy) * W + x * dot, (y * dot + dy) * W + x * dot + dot - 1);
  }
  return alpha;
};

/** Cuts a subject off its paper: whatever the paper reaches from the picture's edge (with `top`, from
 *  its top edge only) becomes clear, paper enclosed by ink (a sail, a wing) stays. Returns alpha, 255 = keep. */
export const cut = (grey, w, h, paper = 232, top = false) => {
  const alpha = new Uint8Array(w * h).fill(255), todo = [];
  const visit = (i) => {
    if (alpha[i] && grey[i] >= paper) todo.push(i), (alpha[i] = 0);
  };
  for (let x = 0; x < w; x++) visit(x), top || visit((h - 1) * w + x);
  for (let y = 0; !top && y < h; y++) visit(y * w), visit(y * w + w - 1);
  while (todo.length) {
    const i = todo.pop(), x = i % w;
    if (x) visit(i - 1);
    if (x < w - 1) visit(i + 1);
    if (i >= w) visit(i - w);
    if (i < w * (h - 1)) visit(i + w);
  }
  return alpha;
};

/** The body of a print: everything but the empty paper above a scene (with `around`, on every side of it).
 *  Gaps up to 2r wide in the lines are closed first, so the sky does not leak into a white wall or a
 *  snowfield through a break in its outline. Returns alpha, 255 = body. */
export const matte = (grey, w, h, r = 6, around = false, paper = 232) => {
  // every pixel within r of a marked one (a disc, so what it closes has no square corners)
  const grow = (a) => {
    const out = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (a[y * w + x]) for (let dy = Math.max(-r, -y); dy <= Math.min(r, h - 1 - y); dy++) {
      const dx = Math.floor(Math.sqrt(r * r - dy * dy));
      out.fill(1, (y + dy) * w + Math.max(0, x - dx), (y + dy) * w + Math.min(w, x + dx + 1));
    }
    return out;
  };
  // the lines made r thicker are the walls; what the paper still reaches is outside; the outside then
  // takes back the r the walls took from it, so the body ends on the outline itself
  const walls = grow(grey.map((v) => +(v < paper)));
  const outside = grow(cut(walls.map((v) => (v ? 0 : 255)), w, h, paper, !around).map((v) => +!v));
  return outside.map((v, i) => (v && grey[i] >= paper ? 0 : 255));
};

/** pixels (rgba, w wide) inside polygon `pts` take the pixel mirrored through (cx, cy); all in the patch's pixels */
export const mend = (px, w, h, cx, cy, pts) => {
  const inside = (x, y) => pts.reduce((v, [ax, ay], i) => {
    const [bx, by] = pts[(i + 1) % pts.length];
    return (ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax ? !v : v;
  }, false);
  const out = Uint8Array.from(px);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (!inside(x + 0.5, y + 0.5)) continue;
    const [mx, my] = [Math.round(2 * cx - x), Math.round(2 * cy - y)];
    if (mx >= 0 && my >= 0 && mx < w && my < h) out.set(px.subarray((my * w + mx) * 4, (my * w + mx) * 4 + 4), (y * w + x) * 4);
  }
  return out;
};

const box = (name) => {
  const i = process.argv.indexOf(`--${name}`);
  return i < 0 ? null : process.argv[i + 1].split(',').map(Number);
};
const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i < 0 ? fallback : Number(process.argv[i + 1]);
};

if (process.argv.includes('--test')) {
  const { default: assert } = await import('node:assert/strict');
  const flat = (v) => dither(new Uint8Array(64).fill(v), 8, 8).reduce((a, b) => a + b, 0);
  assert.equal(flat(0), 64, 'black is all ink');
  assert.equal(flat(255), 0, 'white is all paper');
  assert.equal(flat(128), 32, 'mid grey is half the dots');
  const under = (v) => screen(new Uint8Array(64 * 64).fill(v), 64, 64).reduce((a, b) => a + b, 0) / (64 * 64);
  assert.deepEqual([under(0), under(255)], [1, 0], 'screen: black is all ink, white all paper');
  assert.ok(Math.abs(under(128) - 0.5) < 0.05 && under(64) > under(128) && under(128) > under(192), 'screen: the ink follows the tone');
  assert.deepEqual([...dots(new Uint8Array([1, 0]), 2, 1, 3)], [255, 255, 0, 0, 0, 0, 255, 255, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], 'a dot is a square with a gap');
  // a ring of ink on paper: the paper outside goes, the ring and the paper inside it stay
  const ring = [255, 255, 255, 255, 255, 255, 0, 0, 0, 255, 255, 0, 255, 0, 255, 255, 0, 0, 0, 255, 255, 255, 255, 255, 255];
  assert.deepEqual([...cut(Uint8Array.from(ring), 5, 5)], ring.map((_, i) => (i % 5 > 0 && i % 5 < 4 && i > 4 && i < 20 ? 255 : 0)), 'cut keeps what the ink encloses');
  // two rows of sky, a wall of ink with a one-pixel gap, a room below: closed, the wall keeps the sky out
  const room = [255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 0, 0, 255, 0, 0, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255];
  assert.deepEqual([...matte(Uint8Array.from(room), 5, 5, 1)], room.map((_, i) => (i < 10 || i === 12 ? 0 : 255)), 'matte: the sky stops at the lines, gap or not');
  assert.deepEqual([...matte(Uint8Array.from(room), 5, 5, 0)], room.map((v) => (v ? 0 : 255)), 'matte: an open gap lets the sky in');
  // a 3x1 strip, red | grey | blue: the right pixel, inside the outline, takes the left one through the middle
  const strip = Uint8Array.from([255, 0, 0, 255, 9, 9, 9, 255, 0, 0, 255, 255]);
  assert.deepEqual([...mend(strip, 3, 1, 1, 0, [[2, -1], [3, -1], [3, 2], [2, 2]])], [255, 0, 0, 255, 9, 9, 9, 255, 255, 0, 0, 255], 'mend mirrors through the hub');
  console.log('art.mjs: ok');
} else if (box('patch')) {
  const [src, out] = process.argv.slice(2), [left, top, width, height] = box('patch'), m = await sharp(src).metadata(), pc = (v, of) => ((v / of) * 100).toFixed(3);
  // --quality: a part that moves (a wheel, a band) can be lossy, the page shows the print itself as lossy AVIF anyway
  const q = arg('quality', 0), fix = box('mend');
  let part = sharp(src).extract({ left, top, width, height });
  if (fix) {
    const [cx, cy, ...xy] = fix, pts = xy.reduce((a, v, i) => (i % 2 ? a : [...a, [v - left, xy[i + 1] - top]]), []);
    const px = await part.ensureAlpha().raw().toBuffer();
    part = sharp(mend(px, width, height, cx - left, cy - top, pts), { raw: { width, height, channels: 4 } });
  }
  await part.webp(q ? { quality: q, alphaQuality: 90, effort: 6 } : { lossless: true, effort: 6 }).toFile(out);
  console.log(`${out}: ${width}x${height}, patch; left ${pc(left, m.width)}% top ${pc(top, m.height)}% width ${pc(width, m.width)}% of the picture`);
} else {
  const [src, out] = process.argv.slice(2);
  if (!src || !out) throw new Error('usage: node scripts/art.mjs <in> <out.webp> [--line | --cut] (see the top of this file)');
  const line = process.argv.includes('--line'), cutout = process.argv.includes('--cut'), halftone = process.argv.includes('--screen');
  const own = line || halftone; // the print keeps the picture's own pixels, it is not built of dot cells
  const cells = arg('cells', 400), dot = arg('dot', 4), contrast = arg('contrast', line || cutout ? 1.6 : 1.15);
  let img = sharp(src).flatten({ background: '#fff' }).greyscale();
  if (!cutout) img = img.resize({ width: own ? arg('width', 1600) : cells, withoutEnlargement: line });
  img = img.normalise();
  if (process.argv.includes('--invert')) img = img.negate();
  img = img.gamma(arg('gamma', 1)).linear(contrast, -(128 * contrast) + 128);
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  if (cutout) {
    // toned as the whole picture is, so the detail matches the print it moves over
    const [bx, by, bw, bh] = box('box') ?? [0, 0, info.width, info.height];
    const part = new Uint8Array(bw * bh);
    for (let y = 0; y < bh; y++) part.set(data.subarray((by + y) * info.width + bx, (by + y) * info.width + bx + bw), y * bw);
    const alpha = cut(part, bw, bh), both = Buffer.alloc(bw * bh * 2);
    let x0 = bw, y0 = bh, x1 = -1, y1 = -1;
    for (let i = 0; i < bw * bh; i++) {
      both[i * 2] = part[i];
      if (!(both[i * 2 + 1] = alpha[i])) continue;
      const x = i % bw, y = (i / bw) | 0;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
    if (x1 < 0) throw new Error('nothing but paper in that box');
    const w = x1 - x0 + 1, h = y1 - y0 + 1, pc = (v, of) => ((v / of) * 100).toFixed(2);
    const made = await sharp(both, { raw: { width: bw, height: bh, channels: 2 } }).extract({ left: x0, top: y0, width: w, height: h }).resize({ width: arg('width', 200), withoutEnlargement: true }).webp({ quality: 80, alphaQuality: 90, effort: 6 }).toFile(out);
    console.log(`${out}: ${made.width}x${made.height}, cut; left ${pc(bx + x0, info.width)}% top ${pc(by + y0, info.height)}% width ${pc(w, info.width)}% of the picture`);
  } else {
    const blank = box('blank');
    if (blank) for (let y = blank[1]; y < blank[1] + blank[3]; y++) data.fill(255, y * info.width + blank[0], y * info.width + blank[0] + blank[2]);
    // one channel, 0 = ink and 255 = paper: the picture's own lines, or the dots
    const grey = line ? data : halftone ? screen(data, info.width, info.height, arg('period', 8)).map((v) => (v ? 0 : 255)) : dots(dither(data, info.width, info.height), info.width, info.height, dot).map((v) => 255 - v);
    const W = info.width * (own ? 1 : dot), H = info.height * (own ? 1 : dot);
    // the body, its edge softened by a pixel; every pixel that holds ink stays whole, so the day print is untouched
    const body = await sharp(Buffer.from(matte(grey, W, H, arg('close', 6), process.argv.includes('--around'))), { raw: { width: W, height: H, channels: 1 } }).blur(0.8).toColourspace('b-w').raw().toBuffer();
    const opaque = process.argv.includes('--opaque');
    const both = Buffer.alloc(W * H * 2), fade = (H * arg('fade', 100)) / 100; // the row where the print starts to dissolve
    for (let i = 0; i < W * H; i++) {
      const t = Math.min(1, (H - ((i / W) | 0)) / (H - fade || 1)); // 1 above that row, 0 at the bottom edge; eased, so neither end shows as a line
      (both[i * 2] = grey[i]), (both[i * 2 + 1] = opaque ? 255 : (grey[i] < 232 ? 255 : body[i]) * t * t * (3 - 2 * t));
    }
    // lossless: this is the master in src/assets/art, the site's <Picture> makes the sizes and formats from it
    await sharp(both, { raw: { width: W, height: H, channels: 2 } }).webp({ lossless: true, effort: 6 }).toFile(out);
    console.log(`${out}: ${W}x${H}${line ? ', line' : halftone ? ', screen' : `, ${cells} dots across`}`);
  }
}
