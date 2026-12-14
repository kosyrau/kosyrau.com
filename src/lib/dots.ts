// The dot matrix under src/components/Dots.astro: a print read at one pixel per dot becomes the list of dots to lay.

/** One dot: its cell and how much of the picture it stands for, 0 (barely there) to 1 (solid). */
export type Dot = { x: number; y: number; v: number };

// 4x4 Bayer matrix: the threshold of each cell, so a grey becomes an even pattern of dots rather than noise
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

/** rgba: the print scaled down to w*h pixels. Its alpha is the picture's body (clear where the paper is empty),
 *  its darkness the ink. By day a dot stands for ink, as the engraving prints; at night (`lit`) for the lit body
 *  between the lines, so the night shows the same picture, not its negative. The tones are stretched to the
 *  picture's own range, then a cell gets a dot where its tone passes the cell's threshold. */
export function cells(rgba: Uint8ClampedArray | Uint8Array, w: number, h: number, lit = false): Dot[] {
  const tone = new Float32Array(w * h).fill(-1), seen: number[] = [];
  for (let i = 0; i < w * h; i++) {
    const a = rgba[i * 4 + 3] / 255;
    if (a < 0.05) continue;
    // premultiplied or not, a light pixel carries little ink
    const ink = Math.max(0, 1 - (0.299 * rgba[i * 4] + 0.587 * rgba[i * 4 + 1] + 0.114 * rgba[i * 4 + 2]) / 255 / a);
    tone[i] = a * (lit ? 1 - ink : ink);
    seen.push(tone[i]);
  }
  seen.sort((a, b) => a - b);
  const lo = seen[Math.floor(seen.length * 0.04)] ?? 0, hi = seen[Math.floor(seen.length * 0.97)] ?? 1;
  const out: Dot[] = [];
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const t = tone[y * w + x];
      if (t < 0) continue;
      const v = hi > lo ? Math.min(1, Math.max(0, (t - lo) / (hi - lo))) : t;
      if (v > 0.06 + 0.88 * ((BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16)) out.push({ x, y, v });
    }
  return out;
}
