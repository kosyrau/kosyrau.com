// The dots of a screenshot's print (scripts/art.mjs --screen --width 1440 --period 5): where they sit on screen,
// for the colour that develops out of them (src/scripts/develop.ts).
export const PRINT_W = 1440, PERIOD = 5;
const GAP = 9; // CSS px from dot to dot, about: the wave must read on a 400px card

/** Dot centres of the print's screen, `step` print periods apart, in CSS px of a box `w` wide showing the print `w` wide. */
export function grid(w: number, h: number, step: number) {
  const d = (step * PERIOD * (w / PRINT_W)) / Math.SQRT2, out: number[] = [];
  // the print's dots sit where x+y and x-y are both whole multiples of period*sqrt2: x = i*d, y = j*d, i and j of one parity
  for (let i = -1; i * d <= w + d; i++) for (let j = -1; j * d <= h + d; j++) if (((i + j) & 1) === 0) out.push(i * d, j * d);
  return { d, pts: out };
}
/** How many print periods apart the dots go, so they stay about GAP px apart on screen. */
export const stepFor = (w: number) => Math.max(1, Math.round(GAP / (PERIOD * (w / PRINT_W))));

