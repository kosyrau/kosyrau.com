// GET /crm/find?q=: what the search window of every CRM page shows (the /crm middleware guards it)
import type { APIRoute } from 'astro';
import { json, str } from '../../lib/http';
import { store, stageNames, usd } from '../../lib/crm';

export const prerender = false;

export const GET: APIRoute = ({ url }) => {
  const q = str(url.searchParams.get('q'), 100).toLowerCase();
  if (!q) return json(200, []);
  const stage = stageNames();
  const line = (...parts: (string | false | null)[]) => parts.filter(Boolean).join(' · ');
  return json(200, [
    ...store.leads({ q }).slice(0, 7).map((l) => ({ url: `/crm/lead/${l.id}`, title: line(l.name, l.company), sub: line('Deal', stage[l.status], l.amount > 0 && usd.format(l.amount)) })),
    ...store.clients().filter((c) => [c.name, c.email, c.phone, c.company].join(' ').toLowerCase().includes(q)).slice(0, 5).map((c) => ({ url: `/crm/contact/${c.id}`, title: line(c.name, c.company), sub: line('Contact', c.email) })),
  ]);
};
