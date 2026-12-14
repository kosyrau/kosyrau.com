// Draws a print as a dot matrix on its <canvas> (src/components/Dots.astro). Four motions, all small:
// the dots gather into the picture from a scatter, sweeping left to right, when it first comes on screen;
// the darker (nearer) dots sway against the paler ones as if the camera drifted round the object, and the pointer
// tilts it the same way; a little dust leaves the picture and drifts off; dots near the pointer step aside.
// Nothing moves under reduced motion: the picture is drawn once, whole. The loop runs only while it is on screen.
import { cells, type Dot } from '../lib/dots';

type Live = Dot & { r: number; ph: number; sx: number; sy: number };
type Mote = { d: Live; age: number; life: number; vx: number; vy: number };

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.hasAttribute('data-still');
const ease = (p: number) => 1 - (1 - p) ** 3;

export function mount(cv: HTMLCanvasElement) {
  const box = cv.parentElement!, ctx = cv.getContext('2d')!;
  const area = box.closest('section') ?? box;
  let dots: Live[] = [], motes: Mote[] = [], cols = 0, rows = 0, s = 1, ink = '#000';
  let born = -1, live = false, raf = 0, last = 0, px0: Uint8ClampedArray | null = null, night = false;
  // pointer in canvas pixels, and the tilt that follows it
  let px = -1e4, py = -1e4, tx = 0, ty = 0, gx = 0, gy = 0;

  // the dots follow the theme: by day they stand for the ink, at night for the lit body (cells() in src/lib/dots.ts)
  const lay = () => {
    if (!px0) return;
    const was = new Map(dots.map((d) => [d.y * cols + d.x, d]));
    dots = cells(px0, cols, rows, night).map((d) => {
      const old = was.get(d.y * cols + d.x);
      if (old) return { ...old, v: d.v };
      const turn = Math.random() * Math.PI * 2, far = 3 + Math.random() * 9;
      return { ...d, r: Math.random(), ph: Math.random() * 6.3, sx: Math.cos(turn) * far - 6, sy: Math.sin(turn) * far };
    });
    motes = [];
  };
  const colour = () => {
    ink = getComputedStyle(cv).color;
    const n = document.documentElement.dataset.theme === 'dark';
    if (n !== night || !dots.length) { night = n; lay(); }
  };
  const size = () => {
    const w = box.clientWidth, h = box.clientHeight, k = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(w * k);
    cv.height = Math.round(h * k);
    ctx.setTransform(k, 0, 0, k, 0, 0);
    s = w / (cols || 1);
  };

  const frame = (now: number) => {
    const t = now / 1000, dt = Math.min(0.05, last ? t - last : 0);
    last = t;
    const calm = still();
    if (born < 0) born = t;
    const age = calm ? 1e3 : t - born;
    tx += (gx - tx) * Math.min(1, dt * 3);
    ty += (gy - ty) * Math.min(1, dt * 3);
    const sway = calm ? 0 : Math.sin(t * 0.32) * s * 1.1 + tx, lift = calm ? 0 : Math.cos(t * 0.23) * s * 0.35 + ty;
    const w = cv.width, h = cv.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = ink;
    const q = s * 0.74, R = s * 7;
    for (const d of dots) {
      // gather: each dot waits its turn along the sweep, then lands from its scatter
      const p = ease(Math.min(1, Math.max(0, (age - (d.x / cols) * 0.9 - d.r * 0.45) / 0.9)));
      if (!p) continue;
      const depth = d.v - 0.55;
      let x = d.x * s + depth * sway + (1 - p) * d.sx * s, y = d.y * s + depth * lift + (1 - p) * d.sy * s;
      if (!calm) {
        const ex = x - px, ey = y - py, e = Math.hypot(ex, ey);
        if (e < R && e > 0) {
          const f = (1 - e / R) ** 2 * s * 2.2;
          x += (ex / e) * f;
          y += (ey / e) * f;
        }
      }
      const tw = d.r < 0.12 && !calm ? 0.7 + 0.3 * Math.sin(t * 2.4 + d.ph) : 1;
      ctx.globalAlpha = p * tw * (0.28 + 0.72 * d.v);
      ctx.fillRect(x, y, q, q);
    }
    // dust: a pale dot comes loose now and then and drifts off to the left, fading
    if (!calm && age > 1.6) {
      if (motes.length < 36 && Math.random() < dt * 14) {
        const d = dots[(Math.random() * dots.length) | 0];
        if (d && d.v < 0.6) motes.push({ d, age: 0, life: 3 + Math.random() * 4, vx: -(0.4 + Math.random() * 1.2), vy: (Math.random() - 0.6) * 0.5 });
      }
      motes = motes.filter((m) => (m.age += dt) < m.life);
      for (const m of motes) {
        ctx.globalAlpha = 0.45 * Math.sin((Math.PI * m.age) / m.life);
        ctx.fillRect((m.d.x + m.vx * m.age) * s, (m.d.y + m.vy * m.age) * s, q * 0.7, q * 0.7);
      }
    }
    ctx.globalAlpha = 1;
    raf = live && !calm ? requestAnimationFrame(frame) : 0;
  };
  const run = () => { if (!raf && dots.length) raf = requestAnimationFrame(frame); };

  const img = new Image();
  img.src = cv.dataset.src!;
  img.decode().then(() => {
    const [cx, cy, cw, ch] = cv.dataset.crop!.split(',').map(Number);
    const sx = (img.naturalWidth * cx) / 100, sy = (img.naturalHeight * cy) / 100, sw = (img.naturalWidth * cw) / 100, sh = (img.naturalHeight * ch) / 100;
    cols = +cv.dataset.cols!;
    rows = Math.round((cols * sh) / sw);
    // down in two steps, so each dot is the average of its cell, not one sampled pixel
    const a = document.createElement('canvas'), b = document.createElement('canvas');
    a.width = cols * 4; a.height = rows * 4; b.width = cols; b.height = rows;
    const ac = a.getContext('2d')!, bc = b.getContext('2d', { willReadFrequently: true })!;
    ac.imageSmoothingQuality = bc.imageSmoothingQuality = 'high';
    ac.drawImage(img, sx, sy, sw, sh, 0, 0, a.width, a.height);
    bc.drawImage(a, 0, 0, cols, rows);
    px0 = bc.getImageData(0, 0, cols, rows).data;
    colour();
    size();
    if (live || still()) run();
  });

  new ResizeObserver(() => { size(); if (!raf) run(); }).observe(box);
  new MutationObserver(() => { colour(); if (!raf) run(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-still'] });
  new IntersectionObserver(([e]) => { live = e.isIntersecting; if (live) run(); }).observe(box);
  area.addEventListener('pointermove', (e) => {
    const r = cv.getBoundingClientRect();
    px = e.clientX - r.left;
    py = e.clientY - r.top;
    const ar = area.getBoundingClientRect();
    gx = ((e.clientX - ar.left) / ar.width - 0.5) * s * 5;
    gy = ((e.clientY - ar.top) / ar.height - 0.5) * s * 2;
  });
  area.addEventListener('pointerleave', () => { px = py = -1e4; gx = gy = 0; });
}
