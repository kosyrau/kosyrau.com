// A project's screenshot is shown as the site's print; pointing at it develops the colour photo out of the
// print's own screen. A wave of ink dots runs out from the pointer on the print's grid (45 degrees, a whole
// number of its periods apart), then colour dots grow inside them and join into the photo. Leaving runs it back.
// The colour file loads only on the first point (or, on a phone, once the card is well on screen).
// Hosts: an element with data-color (a srcset) and data-sizes; the element that is pointed at is its .card or
// itself. data-lit marks a host that shows colour: the view transition carries it to the case page and back.
// Reduced motion (data-still): the photo simply takes the print's place.

import { grid, stepFor } from '../lib/screen';

const IN = 0.75, OUT = 0.45; // seconds

const still = () => document.documentElement.hasAttribute('data-still') || matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

function develop(host: HTMLElement) {
  const trigger = host.closest<HTMLElement>('.card') ?? host;
  let img: HTMLImageElement | null = null, cv: HTMLCanvasElement | null = null, ready: Promise<unknown> | null = null;
  let p = 0, to = 0, mx = 0, my = 0, raf = 0, last = 0, inside = false;
  let geo = { w: 0, h: 0, d: 0, pts: [] as number[] };

  const load = () =>
    (ready ??= (() => {
      img = Object.assign(document.createElement('img'), { className: 'dev-c', alt: '', decoding: 'async', sizes: host.dataset.sizes ?? '100vw', srcset: host.dataset.color! });
      img.setAttribute('aria-hidden', 'true');
      cv = Object.assign(document.createElement('canvas'), { className: 'dev-k' });
      cv.setAttribute('aria-hidden', 'true');
      host.append(img, cv);
      return img.decode().catch(() => {});
    })());

  const show = () => {
    // at rest a real <img>, sharp at any size; the canvas only while the dots move
    const moving = p > 0 && p < 1 && !still();
    img!.style.opacity = p >= 1 ? '1' : '0';
    cv!.style.visibility = moving ? 'visible' : 'hidden';
    host.toggleAttribute('data-lit', p >= 1 || to === 1);
    if (moving) draw();
  };

  const draw = () => {
    const c = cv!, w = host.clientWidth, h = host.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
    if (geo.w !== w || geo.h !== h) {
      geo = { w, h, ...grid(w, h, stepFor(w)) };
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
    }
    const x = c.getContext('2d')!, { d, pts } = geo, R = d * 1.06, diag = Math.hypot(w, h), pe = ease(p);
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    x.clearRect(0, 0, w, h);
    const root = getComputedStyle(document.documentElement);
    const ink = new Path2D(), lit = new Path2D();
    for (let k = 0; k < pts.length; k += 2) {
      const px = pts[k], py = pts[k + 1], f = pe * 2.4 - (Math.hypot(px - mx, py - my) / diag) * 1.2;
      const r1 = clamp(f / 0.9) * R, r2 = clamp((f - 0.3) / 0.9) * R;
      if (r1 > 0.3) { ink.moveTo(px + r1, py); ink.arc(px, py, r1, 0, 6.2832); }
      if (r2 > 0.3) { lit.moveTo(px + r2, py); lit.arc(px, py, r2, 0, 6.2832); }
    }
    // the print's ink in this theme: by day the ink, at night the dark of the page (src/styles/art.css)
    x.fillStyle = root.getPropertyValue('--print-ink').trim() || root.getPropertyValue('--ink').trim();
    x.fill(ink);
    x.save(); x.clip(lit);
    const i = img!, s = Math.max(w / i.naturalWidth, h / i.naturalHeight); // object-fit: cover, top
    x.drawImage(i, (w - i.naturalWidth * s) / 2, 0, i.naturalWidth * s, i.naturalHeight * s);
    x.restore();
  };

  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    p = still() ? to : to ? Math.min(1, p + dt / IN) : Math.max(0, p - dt / OUT);
    show();
    if (p !== to) raf = requestAnimationFrame(tick);
    else { raf = 0; last = 0; }
  };

  const go = (on: 0 | 1, x?: number, y?: number) => {
    if (x != null && y != null) { mx = x; my = y; }
    to = on;
    if (!on && !ready) return; // never shown: nothing to load or run back
    if (on) host.setAttribute('data-lit', '');
    load().then(() => { if (!raf && p !== to) raf = requestAnimationFrame(tick); else if (!raf) show(); });
  };
  const at = (e: PointerEvent): [number, number] => { const r = host.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

  trigger.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') { inside = true; go(1, ...at(e)); } });
  trigger.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') { inside = false; go(0, ...at(e)); } });
  trigger.addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') [mx, my] = at(e); });
  // keyboard: the card's own link in focus counts as pointing at its middle (a tag link in it does not)
  trigger.addEventListener('focusin', (e) => { if ((e.target as Element).matches('a.cover:focus-visible')) go(1, host.clientWidth / 2, host.clientHeight / 3); });
  trigger.addEventListener('focusout', () => { if (!inside) go(0); });

  // nothing to point with: the photo develops from the middle once the card is well on screen, and goes back as it leaves
  if (matchMedia('(hover: none)').matches && trigger !== host) {
    new IntersectionObserver(([e]) => go(e.isIntersecting ? 1 : 0, host.clientWidth / 2, host.clientHeight / 2), { rootMargin: '-25% 0px', threshold: 0.75 }).observe(host);
  }

  // came in lit from the other page (Base.astro sets data-lit and sends 'lit' on pagereveal, before or after this runs):
  // in colour at once, then back to the print unless pointed at
  const arrive = () => {
    p = to = 1;
    go(1, host.clientWidth / 2, host.clientHeight / 3);
    setTimeout(() => { if (!inside && !trigger.matches(':focus-within')) go(0, host.clientWidth / 2, host.clientHeight / 3); }, 1400);
  };
  host.addEventListener('lit', arrive);
  if (host.hasAttribute('data-lit')) arrive();
}

document.querySelectorAll<HTMLElement>('[data-color]').forEach(develop);
