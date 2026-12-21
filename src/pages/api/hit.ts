// POST /api/hit { what, page } — one more visit, chat, form… today, in that section of the site (lib/hits.ts).
// Counted without a trace of who it was: the address only holds back a flood, in memory (lib/limit.ts).
import type { APIRoute } from 'astro';
import { store } from '../../lib/crm';
import { day } from '../../lib/db';
import { count, isHit } from '../../lib/hits';
import { json, readJson, str } from '../../lib/http';
import { allow } from '../../lib/limit';

export const prerender = false;

const BOT = /bot|crawl|spider|slurp|lighthouse|headless/i;

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const b = await readJson(request, 1000);
  if (!b || !isHit(b.what)) return json(400);
  // robots are not visitors; the owner's own browser does not report at all (scripts/hit.ts)
  if (!BOT.test(request.headers.get('user-agent') ?? 'bot') && allow(`hit:${clientAddress}`, 120)) count(store, day(), b.what, str(b.page, 300));
  return json(200);
};
