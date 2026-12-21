// Tells the server that something happened on this page, for the CRM's daily totals (lib/hits.ts). Nothing about the visitor
// is sent or kept; each thing counts once a page.
import type { Hit } from '../lib/hits';

const told = new Set<Hit>();
export function hit(what: Hit) {
  if (told.has(what)) return;
  try {
    if (localStorage.getItem('owner')) return; // a browser the CRM was opened in (layouts/Crm.astro)
  } catch {}
  told.add(what);
  navigator.sendBeacon?.('/api/hit', new Blob([JSON.stringify({ what, page: location.pathname })], { type: 'application/json' }));
}

/** A visit begins on a page reached from outside: not from another page of the site, not by Reload or Back. */
export function visit() {
  let from = document.referrer;
  try {
    from = sessionStorage.getItem('came') ?? from; // sent on to the browser's language (Base.astro): the site that brought them there
    sessionStorage.removeItem('came');
  } catch {}
  const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  if (nav?.type === 'navigate' && !from.startsWith(location.origin)) hit('visit');
}
