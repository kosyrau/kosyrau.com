// What happens in each print (src/assets/art/<name>.webp): the markup laid over the picture.
// Places and sizes are % of the picture; travel is in cqw (1cqw = 1% of the picture's width).
// The cut-outs are in public/art/life (made by `node scripts/art.mjs --cut`); the rules are in src/styles/art.css.
// Every place here was read off the print itself: a detail that sits beside its chimney or window is a mistake.
// The prints' bodies (see scripts/art.mjs) use the defaults, except bridge (--close 16) and telegraph (--around --close 1).
// vitali is a photograph: its figure cut onto white paper, then --screen --width 1536 --contrast 1 --around --close 5 --fade 58.
// The light theme is the day (gulls), the dark theme is the night (stars, lamps, lit windows).
type Vars = Record<string, string | number>;
type Pt = [x: number, y: number];
const css = (v: Vars) => Object.entries(v).map(([k, x]) => `--${k}:${x}`).join(';');
const at = (x: number, y: number, w?: number): Vars => ({ x: `${x}%`, y: `${y}%`, ...(w ? { w: `${w}%` } : {}) });

const el = (cls: string, v: Vars, inner = '') => `<span class="life ${cls}" style="${css(v)}">${inner}</span>`;
// pixel sizes of the cut-outs, so the browser knows each one's shape before it loads
const sizes: Record<string, string> = { balloon: 'width="291" height="437"', puff: 'width="120" height="148"', sail: 'width="160" height="151"', shuttle: 'width="181" height="33"', fall: 'width="49" height="55"' };
const pic = (img: string, size = sizes[img], cls = '') => `<img${cls && ` class="${cls}"`} src="/art/life/${img}.webp" alt="" ${size} loading="lazy" decoding="async">`;

/** A part of the machine that moves: a patch of the print (`node scripts/art.mjs <print> public/art/life/<img>.webp
 *  --patch x,y,w,h`), laid over its own place. Its box and outline are in pixels of the 1536 x 1024 print. */
type Box = [x: number, y: number, w: number, h: number];
const place = ([x, y, w]: Box) => at(x / 15.36, y / 10.24, w / 15.36);
const outline = ([bx, by, bw, bh]: Box, pts: Pt[]) => `polygon(${pts.map(([x, y]) => `${(((x - bx) / bw) * 100).toFixed(1)}% ${(((y - by) / bh) * 100).toFixed(1)}%`).join(',')})`;
const part = (img: string, box: Box) => pic(img, `width="${box[2]}" height="${box[3]}"`);

/** A wheel turns: the patch cut to the wheel's face, an ellipse [cx, cy, rx, ry, tilt in degrees], and spun as the
 *  circle it is, seen at that angle, on its hub [hx, hy] (the middle of the face unless given). t = seconds a turn;
 *  negative turns it anticlockwise. */
const wheel = (img: string, box: Box, [cx, cy, rx, ry, tilt, hx = cx, hy = cy]: number[], t: number, v: Vars = {}) => {
  const r = (tilt * Math.PI) / 180, rim = Array.from({ length: 40 }, (_, i): Pt => {
    const a = (i / 40) * Math.PI * 2, [ex, ey] = [rx * Math.cos(a), ry * Math.sin(a)];
    return [cx + ex * Math.cos(r) - ey * Math.sin(r), cy + ex * Math.sin(r) + ey * Math.cos(r)];
  });
  const [bx, by, bw, bh] = box;
  return el('life-wheel', { ...place(box), clip: outline(box, rim), ox: `${(((hx - bx) / bw) * 100).toFixed(1)}%`, oy: `${(((hy - by) / bh) * 100).toFixed(1)}%`, k: +(rx / ry).toFixed(3), tilt: `${tilt}deg`, t: `${Math.abs(t)}s`, dir: t < 0 ? 'reverse' : 'normal', ...v }, part(img, box));
};

/** a patch that is nudged by (dx, dy) cqw and back, on the beat of `kind` (a keyframes rule in art.css) */
/** what runs along a band (punched cards, paper tape): the patch slides (dx, dy) cqw a cycle inside the band's outline,
 *  as flow() does with water */
const band = (img: string, box: Box, dx: number, dy: number, pts: Pt[], t: number, across = false) => stream(img, box, dx, dy, pts, t, across, 'life-band');
/** water running over a stretch of the print: as band(), with the copies crossing all the way, as flow() does */
const stream = (img: string, box: Box, dx: number, dy: number, pts: Pt[], t: number, across = false, cls = '') =>
  el(`life-flow ${cls}`, { ...place(box), dx: `${dx}cqw`, dy: `${dy}cqw`, t: `${t}s`, clip: outline(box, pts), ...(across ? { fade: '90deg' } : {}) }, part(img, box) + part(img, box));

const nudge = (img: string, box: Box, kind: string, v: Vars) => el(`life-nudge life-${kind}`, { ...place(box), ...v }, part(img, box));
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

/** many small marks (stars, lights, motes) in `groups` that pulse out of step; t = seconds of one pulse */
const dots = (kind: 'stars' | 'lights' | 'motes', pts: Pt[], t: number, cls = '', groups = 3) => {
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

/** stones dropping from a broken edge at [x, y] */
const pebbles = (x: number, y: number, dx: number) => [0, 1, 2, 3].map((i) => el('life-pebble', { ...at(x + (i % 2) * 0.8, y + (i % 3) * 0.6), w: `${0.24 + (i % 3) * 0.09}cqw`, dx: `${dx * (0.5 + i * 0.3)}cqw`, t: `${6.5 + i * 2.3}s`, d: `${-i * 3.1}s` })).join('');

export const life: Record<string, string> = {
  // the mill's wheel turns and its water falls, the river runs over the stones, the train and the mill smoke;
  // by day gulls cross the valley, by night the stars come out and the town lights its windows
  surveyor:
    stars([2, 3, 98, 38]) +
    flock({ ...at(-20, 14, 18), dx: '135cqw', t: '46s' }, [[0, 30, 15], [24, 6, 17], [47, 44, 14], [72, 18, 17]]) +
    // the engine's funnel: the drawn smoke lies level over the carriages (to 30% across, 51-54% down), and the puffs run along it
    steam(40.4, 55.5, 1.5, -7.6, -1.3, 5, 6, true) +
    // the mill's chimney
    steam(87.4, 65.4, 2.2, 2.4, -3.8, 4, 8) +
    // the mill wheel turns, the water falling from it stays (the patch has the fall's place filled with spokes from above
    // the hub: --mend 1270,838,1262,846,1283,845,1278,880,1312,890,1312,900,1228,900,1236,872,1250,853)
    wheel('mill-wheel', [1236, 784, 68, 108], [1270, 838, 27, 49, 12], 16, { clip: outline([1236, 784, 68, 108], [[1296, 844], [1294, 851], [1292, 858], [1289, 865], [1285, 871], [1281, 876], [1277, 878], [1281, 848], [1262, 846], [1245, 866], [1243, 862], [1242, 855], [1242, 847], [1242, 840], [1244, 832], [1246, 825], [1248, 818], [1251, 811], [1255, 805], [1259, 800], [1263, 796], [1267, 793], [1272, 791], [1276, 790], [1280, 790], [1284, 792], [1288, 794], [1291, 798], [1294, 803], [1296, 808], [1297, 814], [1298, 821], [1298, 829], [1298, 836]]) }) +
    // the tail-race leaves the wheel at its hub (81.7-83.4% across, 82.7% down) and arcs down-left into the foam (80.5-82.6%, 87.3%)
    flow('fall', 80.404, 82.422, 3.19, -0.52, 1.7, [[40, 7], [22, 33], [11, 63], [4, 87], [70, 96], [71, 83], [76, 53], [84, 25], [95, 3]]) +
    // the river runs: the pool by the mill and the reach in front drift left, the little falls between the stones drop
    stream('river-pool', [880, 840, 340, 62], -0.45, 0.04, [[885, 845], [970, 842], [1000, 855], [1060, 862], [1110, 872], [1160, 880], [1210, 888], [1215, 900], [960, 900], [935, 882], [885, 872]], 3.2, true) +
    stream('river-run', [1040, 928, 450, 56], -0.5, 0.05, [[1050, 937], [1170, 937], [1195, 932], [1265, 932], [1270, 930], [1400, 928], [1455, 935], [1482, 955], [1462, 975], [1295, 980], [1262, 962], [1195, 954], [1120, 956], [1050, 956]], 2.6, true) +
    stream('river-falls', [1040, 900, 215, 40], -0.1, 0.32, [[1045, 905], [1102, 905], [1102, 934], [1045, 934]], 1.2) +
    stream('river-falls', [1040, 900, 215, 40], -0.1, 0.32, [[1192, 908], [1252, 904], [1254, 934], [1192, 934]], 1.4) +
    stream('river-rapids', [1250, 970, 180, 40], -0.15, 0.32, [[1312, 980], [1420, 978], [1424, 1006], [1312, 1006]], 1.3) +
    // windows of the town, then of the mill
    dots('lights', [[72.9, 61.4], [74.1, 61.5], [78.3, 61.6], [79.3, 61.6], [78.8, 62.8], [82.1, 60.6], [87.5, 59.5], [88.2, 62.2], [88.2, 63.4], [91.2, 58.6], [90.2, 63.9], [91.2, 63.9], [81.05, 75], [84.95, 75], [86.85, 74.9], [91.2, 73.9], [91.2, 70.2], [97.9, 76.1]], 6, 'life-night', 2),
  // the balloon wanders over the harbour, a boat sails out and back and gulls pass behind the balloon;
  // by night the lighthouse turns its beam and the town is lit
  balloon:
    stars([2, 3, 98, 46], 44) +
    flock({ ...at(-16, 30, 14), dx: '128cqw', dy: '-9cqw', t: '52s' }, [[0, 40, 17], [36, 8, 20], [72, 46, 15]]) +
    // its rigging is bare lines: drawn in ink by day (balloon-day), lit like the land by night (balloon)
    el('life-float', at(46.35, 1.76, 18.95), pic('balloon-day', sizes.balloon, 'life-day') + pic('balloon', sizes.balloon, 'life-night')) +
    el('life-sail', { ...at(44, 76.5, 5.4), dx: '30cqw', t: '110s' }, pic('sail')) +
    el('life-beam life-night', { ...at(93.1, 53, 34), t: '10s' }) +
    el('life-glow life-night', { ...at(93.1, 53, 7), t: '2.5s' }) +
    // windows along the quay, on the hill, in the keeper's house and up the lighthouse
    dots('lights', [[3.7, 62.3], [6.2, 62.3], [5, 67.9], [0.7, 66.4], [8, 67.6], [10.6, 67.6], [12.5, 67.6], [8.2, 64.7], [15.4, 67.4], [17.8, 67.4], [16.6, 64.9], [24.8, 68.8], [26.6, 68.8], [29, 64.6], [30.3, 64.7], [31.1, 65.9], [34.2, 68.8], [35.5, 68.8], [39, 68.6], [19.7, 54.2], [29, 55], [94.7, 66.2], [96.25, 66.2], [93, 56.5]], 6, 'life-night', 2),
  // the engine steams and dust hangs in the light of the windows
  workshop: steam(74.4, 24.3, 5, -4, -6, 5, 7.5) + dots('motes', scatter(26, [8, 30, 96, 62], 8), 15),
  // the shuttle (the drawn one, lifted out of the print) is thrown along the race to one box and back to the other
  // the loom weaves: the gears turn, the cards run down to the loom and up into it, one card a throw; the shuttle is thrown
  // from box to box and after each throw the batten beats the thread home
  loom:
    wheel('loom-gear', [216, 568, 126, 254], [278, 694, 58, 122, -4], 48) +
    wheel('loom-pinion', [219, 815, 80, 124], [259, 877, 38, 60, 0], -24) +
    band('loom-cards-in', [384, 290, 166, 190], 0.29, 0.66, [[386, 293], [463, 293], [478, 322], [495, 380], [512, 425], [530, 452], [548, 470], [470, 478], [452, 458], [430, 410], [405, 352]], 1.1) +
    band('loom-cards-up', [553, 196, 197, 282], 0.29, -0.66, [[555, 475], [640, 475], [652, 448], [676, 400], [700, 350], [728, 300], [745, 240], [748, 198], [690, 198], [655, 262], [628, 322], [600, 390], [572, 440]], 1.1) +
    nudge('loom-batten', [598, 640, 572, 76], 'beat', { dy: '0.22cqw', t: '3.4s' }) +
    el('life-shuttle', { ...at(53.78, 66.31, 11.78), ax: '-13.98cqw', ay: '0.28cqw', bx: '9.82cqw', by: '-0.26cqw', t: '3.4s' }, pic('shuttle')) +
    dots('motes', scatter(22, [4, 42, 96, 70], 9), 17),
  // the engine calculates: a glint steps down each column of number wheels, one column after another
  engine:
    // a column of figure wheels turns a tooth, then the next one to its left takes the carry
    ([[1102, 1180, 412, 640], [1045, 1088, 412, 640], [952, 995, 425, 622], [872, 911, 420, 636], [792, 834, 425, 626], [708, 750, 430, 636], [636, 670, 440, 640]] as const)
      .map(([x0, x1, y0, y1], i) => nudge('engine-wheels', [625, 405, 565, 240], 'click', { clip: outline([625, 405, 565, 240], [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]), dx: '0.29cqw', t: '3.2s', d: `${(i * 0.42).toFixed(2)}s` }))
      .join('') +
    [43.2, 48.4, 53.6, 58.9, 64.2].map((x, i) => el('life-tick', { ...at(x - 1.8, 39.6, 3.6), dy: '15.2cqw', t: '3.2s', d: `${-0.4 * (4 - i)}s` })).join('') +
    el('life-tick', { ...at(68.6, 39.6, 7.6), dy: '15.2cqw', t: '6.4s' }) +
    dots('motes', scatter(16, [3, 26, 36, 60], 10), 16),
  // the lamp burns; at night it lights the desk
  desk: el('life-glow life-night', { ...at(36.4, 46, 34), t: '3.4s' }) + el('life-flame', at(36.4, 50.2, 1.1)),
  // a message comes in: the operator's key taps it out, the register's wheel turns and the tape runs out of it onto the
  // desk; gulls pass the open window; the lamp burns
  telegraph:
    wheel('telegraph-wheel', [180, 558, 128, 166], [244, 640, 60, 79, 0, 237, 645], 14) +
    band('telegraph-tape', [425, 650, 140, 190], 0.13, 0.48, [[432, 656], [500, 656], [530, 690], [552, 740], [560, 800], [556, 836], [490, 832], [505, 790], [495, 740], [465, 690]], 0.9) +
    band('telegraph-tape-desk', [280, 826, 284, 96], -0.5, 0.11, [[285, 890], [330, 880], [400, 862], [470, 842], [520, 830], [556, 836], [560, 858], [520, 874], [470, 892], [400, 910], [330, 918], [285, 918]], 0.9, true) +
    // the key's lever rocks on its trunnion: dot, dot, dash
    nudge('telegraph-key', [1036, 708, 162, 128], 'key', { clip: outline([1036, 708, 162, 128], [[1045, 786], [1120, 786], [1121, 745], [1129, 723], [1160, 714], [1190, 724], [1195, 750], [1184, 776], [1192, 792], [1192, 828], [1140, 832], [1090, 824], [1045, 824]]), ox: '10%', oy: '78%', t: '4.2s' }) +
    el('life-window life-day', { ...at(66, 27, 29), h: '30%' }, flock({ ...at(-45, 14, 36), dx: '52cqw', dy: '-1.5cqw', t: '32s' }, [[0, 30, 15], [42, 5, 17], [76, 40, 13]], '')) +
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
