// POST /api/opened: a deal's pay page was opened by a person (the page's own script calls it, so link previews do not count).
// The body is the page's token.
import type { APIRoute } from 'astro';
import { allow } from '../../lib/limit';
import { json } from '../../lib/http';
import { store, payOpened } from '../../lib/crm';
import { dealOfToken } from '../../lib/chat';

export const prerender = false;

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!allow(`opened:${clientAddress}`, 20)) return json(429);
  const id = dealOfToken(store, (await request.text()).slice(0, 200));
  if (id) payOpened(id);
  return json(200);
};
