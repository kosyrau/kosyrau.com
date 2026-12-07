// What happens in each print (src/assets/art/<name>.webp): the markup laid over the picture.
// Places and sizes are % of the picture; travel is in cqw (1cqw = 1% of the picture's width).
// The cut-outs are in public/art/life (made by `node scripts/art.mjs --cut`); the rules are in src/styles/art.css.
// Every place here was read off the print itself: a detail that sits beside its chimney or window is a mistake.
// The prints' bodies (see scripts/art.mjs) use the defaults, except bridge (--close 16) and telegraph (--around --close 1).
// vitali is a photograph: its figure cut onto white paper, then --screen --width 1536 --contrast 1 --around --close 5 --fade 58.
// The light theme is the day (gulls, glints on water), the dark theme is the night (stars, lamps, lit windows).
type Vars = Record<string, string | number>;
type Pt = [x: number, y: number];
const css = (v: Vars) => Object.entries(v).map(([k, x]) => `--${k}:${x}`).join(';');
const at = (x: number, y: number, w?: number): Vars => ({ x: `${x}%`, y: `${y}%`, ...(w ? { w: `${w}%` } : {}) });

const el = (cls: string, v: Vars, inner = '') => `<span class="life ${cls}" style="${css(v)}">${inner}</span>`;
// pixel sizes of the cut-outs, so the browser knows each one's shape before it loads
const sizes: Record<string, string> = { balloon: 'width="291" height="437"', puff: 'width="120" height="148"', sail: 'width="160" height="151"', shuttle: 'width="181" height="33"', fall: 'width="49" height="55"' };
const pic = (img: string) => `<img src="/art/life/${img}.webp" alt="" ${sizes[img]} loading="lazy" decoding="async">`;
/** water that flows: a patch of the print itself (`node scripts/art.mjs <print> <out> --patch`, which prints its place),
 *  laid over where it was cut and slid dx/dy cqw along the stream, inside `clip` (% of the patch) */
const flow = (img: string, x: number, y: number, w: number, dx: number, dy: number, clip: Pt[], t = 1.5) =>
  el('life-flow', { ...at(x, y, w), dx: `${dx}cqw`, dy: `${dy}cqw`, t: `${t}s`, clip: `polygon(${clip.map(([px, py]) => `${px}% ${py}%`).join(',')})` }, pic(img) + pic(img));

/** gulls: [x %, y %, width %] inside the flock's own box; each beats its wings and glides at its own pace */
const flock = (v: Vars, gulls: [number, number, number][], cls = 'life-day') =>
  el(`life-flock ${cls}`, v, gulls.map(([x, y, w], i) => `<i class="gull" style="${css({ ...at(x, y, w), d: `${-1.37 * i}s`, beat: `${0.84 + ((i * 7) % 5) * 0.06}s`, bob: `${2.8 + ((i * 3) % 4) * 0.5}s` })}"><b></b><b></b><b></b><b></b></i>`).join(''));

/** steam from a chimney at [x, y]: `n` puffs `w` wide, one after another, drifting dx/dy cqw.
 *  `trail`: the smoke of an engine under way, which lifts off the funnel and then lies back level along the train */
const steam = (x: number, y: number, w: number, dx: number, dy: number, n = 5, t = 7, trail = false) =>
  Array.from({ length: n }, (_, i) => el(`life-puff${trail ? ' life-trail' : ''}`, { ...at(x - w / 2, y - w * 1.85, w), dx: `${dx * (0.7 + (i % 3) * 0.3)}cqw`, dy: `${dy}cqw`, t: `${t}s`, d: `${(-t / n) * i}s` }, pic('puff'))).join('');

/** n points spread over a box of the picture, the same on every build */
const scatter = (n: number, [x0, y0, x1, y1]: number[], seed = 1): Pt[] => {
  let s = seed * 7919;
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  return Array.from({ length: n }, () => [x0 + rnd() * (x1 - x0), y0 + rnd() * (y1 - y0)]);
};

/** many small marks (stars, lights, glints, motes) in `groups` that pulse out of step; t = seconds of one pulse */
const dots = (kind: 'stars' | 'lights' | 'glints' | 'motes', pts: Pt[], t: number, cls = '', groups = 3) => {
  // a lit window is given by its middle (half of the mark's 0.3 x 0.4cqw is taken off), the other marks by their corner
  const [mx, my] = kind === 'lights' ? [0.15, 0.2] : [0, 0];
  return Array.from({ length: groups }, (_, g) =>
    el(`life-dots life-${kind} ${cls}`, {
      at: pts.filter((_, i) => i % groups === g).map(([x, y]) => `${(x + 20 - mx).toFixed(2)}cqw ${((y * 2) / 3 - my).toFixed(2)}cqw`).join(','),
      t: `${(t * (1 + g * 0.23)).toFixed(1)}s`,
      d: `${(-t * g * 0.37).toFixed(1)}s`,
    }),
  ).join('');
};
const stars = (box: number[], n = 36) => dots('stars', scatter(n, box, n), 4, 'life-night');

/** a telegraph wire through these points, sagging between the poles; dot-dot-dash runs along it.
 *  `hide`: ellipses [cx, cy, rx, ry] in % where the drawn wire passes behind something (a tree, a window leaf) */
const wire = (pts: Pt[], v: Vars = {}, hide: number[][] = []) => {
  const p = pts.map(([x, y]) => [x * 15.36, y * 10.24]);
  const d = p.map(([x, y], i) => (i ? `Q${Math.round((p[i - 1][0] + x) / 2)} ${Math.round((p[i - 1][1] + y) / 2 + Math.hypot(x - p[i - 1][0], y - p[i - 1][1]) * 0.07)} ${Math.round(x)} ${Math.round(y)}` : `M${Math.round(x)} ${Math.round(y)}`)).join('');
  const id = `wire-${Math.round(p[0][0])}-${Math.round(p[0][1])}`;
  const mask = hide.length ? `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="1536" height="1024"><rect width="1536" height="1024" fill="#fff"/>${hide.map(([cx, cy, rx, ry]) => `<ellipse cx="${Math.round(cx * 15.36)}" cy="${Math.round(cy * 10.24)}" rx="${Math.round(rx * 15.36)}" ry="${Math.round(ry * 10.24)}"/>`).join('')}</mask>` : '';
  return `<svg class="life life-stage" viewBox="0 0 1536 1024" preserveAspectRatio="none" aria-hidden="true">${mask}<g${mask && ` mask="url(#${id})"`}><path class="life-wire" pathLength="100" d="${d}" style="${css(v)}"/></g></svg>`;
};

/** stones dropping from a broken edge at [x, y] */
const pebbles = (x: number, y: number, dx: number) => [0, 1, 2, 3].map((i) => el('life-pebble', { ...at(x + (i % 2) * 0.8, y + (i % 3) * 0.6), w: `${0.24 + (i % 3) * 0.09}cqw`, dx: `${dx * (0.5 + i * 0.3)}cqw`, t: `${6.5 + i * 2.3}s`, d: `${-i * 3.1}s` })).join('');

export const life: Record<string, string> = {
  // messages run along the telegraph line, the mill's water falls, the river glints, the train and the mill smoke;
  // by day gulls cross the valley, by night the stars come out and the town lights its windows
  surveyor:
    stars([2, 3, 98, 38]) +
    flock({ ...at(-20, 14, 18), dx: '135cqw', t: '46s' }, [[0, 30, 15], [24, 6, 17], [47, 44, 14], [72, 18, 17]]) +
    // the engine's funnel: the drawn smoke lies level over the carriages (to 30% across, 51-54% down), and the puffs run along it
    steam(40.4, 55.5, 1.5, -7.6, -1.3, 5, 6, true) +
    // the mill's chimney
    steam(87.4, 65.4, 2.2, 2.4, -3.8, 4, 8) +
    // pole to pole; between the first two the wires run behind a tree
    wire([[32.4, 67], [44.6, 72.2], [52.2, 73.3], [57.4, 72.9], [60.7, 72.1], [63, 71.4], [64.9, 70.6], [66.4, 70], [67.6, 69.4], [68.6, 68.8], [69.5, 68.3]], { t: '9s' }, [[40, 73.5, 4.3, 6.5]]) +
    // the tail-race leaves the wheel at its hub (81.7-83.4% across, 82.7% down) and arcs down-left into the foam (80.5-82.6%, 87.3%)
    flow('fall', 80.404, 82.422, 3.19, -0.52, 1.7, [[40, 7], [22, 33], [11, 63], [4, 87], [70, 96], [71, 83], [76, 53], [84, 25], [95, 3]]) +
    dots('glints', [...scatter(4, [74.6, 65.6, 78, 68.6], 2), ...scatter(7, [56, 78, 77, 82.5], 3), ...scatter(9, [69, 85, 96, 93], 4)], 3.4, 'life-day') +
    // windows of the town, then of the mill
    dots('lights', [[72.9, 61.4], [74.1, 61.5], [78.3, 61.6], [79.3, 61.6], [78.8, 62.8], [82.1, 60.6], [87.5, 59.5], [88.2, 62.2], [88.2, 63.4], [91.2, 58.6], [90.2, 63.9], [91.2, 63.9], [81.05, 75], [84.95, 75], [86.85, 74.9], [91.2, 73.9], [91.2, 70.2], [97.9, 76.1]], 6, 'life-night', 2),
  // the balloon wanders over the harbour, a boat sails out and back, the sea glints and gulls pass behind the balloon;
  // by night the lighthouse turns its beam and the town is lit
  balloon:
    stars([2, 3, 98, 46], 44) +
    flock({ ...at(-16, 30, 14), dx: '128cqw', dy: '-9cqw', t: '52s' }, [[0, 40, 17], [36, 8, 20], [72, 46, 15]]) +
    el('life-float', at(46.35, 1.76, 18.95), pic('balloon')) +
    el('life-sail', { ...at(44, 76.5, 5.4), dx: '30cqw', t: '110s' }, pic('sail')) +
    dots('glints', [...scatter(8, [47, 80, 78, 86], 5), ...scatter(8, [50, 88, 76, 96], 6), ...scatter(5, [60, 73.6, 80, 76.6], 7)], 3.2, 'life-day') +
    el('life-beam life-night', { ...at(93.1, 53, 34), t: '10s' }) +
    el('life-glow life-night', { ...at(93.1, 53, 7), t: '2.5s' }) +
    // windows along the quay, on the hill, in the keeper's house and up the lighthouse
    dots('lights', [[3.7, 62.3], [6.2, 62.3], [5, 67.9], [0.7, 66.4], [8, 67.6], [10.6, 67.6], [12.5, 67.6], [8.2, 64.7], [15.4, 67.4], [17.8, 67.4], [16.6, 64.9], [24.8, 68.8], [26.6, 68.8], [29, 64.6], [30.3, 64.7], [31.1, 65.9], [34.2, 68.8], [35.5, 68.8], [39, 68.6], [19.7, 54.2], [29, 55], [94.7, 66.2], [96.25, 66.2], [93, 56.5]], 6, 'life-night', 2),
  // the engine steams and dust hangs in the light of the windows
  workshop: steam(74.4, 24.3, 5, -4, -6, 5, 7.5) + dots('motes', scatter(26, [8, 30, 96, 62], 8), 15),
  // the shuttle (the drawn one, lifted out of the print) is thrown along the race to one box and back to the other
  loom: el('life-shuttle', { ...at(53.78, 66.31, 11.78), ax: '-13.98cqw', ay: '0.28cqw', bx: '9.82cqw', by: '-0.26cqw', t: '3.4s' }, pic('shuttle')) + dots('motes', scatter(22, [4, 42, 96, 70], 9), 17),
  // the engine calculates: a glint steps down each column of number wheels, one column after another
  engine:
    [43.2, 48.4, 53.6, 58.9, 64.2].map((x, i) => el('life-tick', { ...at(x - 1.8, 39.6, 3.6), dy: '15.2cqw', t: '3.2s', d: `${-0.4 * (4 - i)}s` })).join('') +
    el('life-tick', { ...at(68.6, 39.6, 7.6), dy: '15.2cqw', t: '6.4s' }) +
    dots('motes', scatter(16, [3, 26, 36, 60], 10), 16),
  // the lamp burns; at night it lights the desk
  desk: el('life-glow life-night', { ...at(36.4, 46, 34), t: '3.4s' }) + el('life-flame', at(36.4, 50.2, 1.1)),
  // messages leave along the wires; gulls pass the open window; the lamp burns
  telegraph:
    el('life-window life-day', { ...at(66, 27, 29), h: '30%' }, flock({ ...at(-45, 14, 36), dx: '52cqw', dy: '-1.5cqw', t: '32s' }, [[0, 30, 15], [42, 5, 17], [76, 40, 13]], '')) +
    // along the conduit, behind the open window leaf, up to the pole's top arm and away from pole to pole
    wire([[49, 49.8], [54.2, 49.9], [63.5, 48.4], [69.4, 43.7], [72.7, 43.2], [75.8, 43.3], [82.2, 52.2], [86.1, 54.7], [88.3, 56.2], [90, 57], [91.2, 57.7]], { t: '7s' }, [[58.8, 46, 4.5, 14]]) +
    el('life-glow life-night', { ...at(8, 40, 30), t: '3s' }) +
    el('life-flame', at(8, 41.6, 0.9)),
  // dust in the light under the glass roof; over the roof gulls pass by day and stars stand at night
  hall:
    dots('motes', scatter(30, [8, 26, 92, 58], 11), 18) +
    stars([2, 3, 98, 21], 30) +
    flock({ ...at(-16, 9, 12), dx: '128cqw', dy: '-3cqw', t: '54s' }, [[0, 30, 18], [44, 6, 20], [78, 42, 16]]),
  // stones work loose from the broken arch, fog moves through the gorge; by day two gulls cross the gap
  bridge:
    stars([2, 3, 98, 40]) +
    el('life-fog', { ...at(38, 62, 30), dx: '9cqw', t: '34s' }) +
    el('life-fog', { ...at(52, 74, 26), dx: '-8cqw', t: '46s', d: '-12s' }) +
    flock({ ...at(-16, 34, 13), dx: '128cqw', dy: '-6cqw', t: '48s' }, [[0, 30, 18], [46, 8, 20]]) +
    pebbles(42.4, 60.6, -0.6) +
    pebbles(71.6, 58.6, 0.7),
};
