// GET /api/health — for a health check. Loading the CRM here starts its timers (rules, inbox, digest, backup):
// scripts/start.mjs calls it once the server is up, so they run right after a deploy.
import type { APIRoute } from 'astro';
import { json } from '../../lib/http';
import { store } from '../../lib/crm';

export const prerender = false;

export const GET: APIRoute = () => json(200, { ok: store.stages().length > 0 });
