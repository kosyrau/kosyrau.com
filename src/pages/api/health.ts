// GET /api/health — the container's health check. Loading the CRM here starts its timers (rules, inbox, digest, backup)
// right after a deploy instead of at the first visit to the CRM.
import type { APIRoute } from 'astro';
import { json } from '../../lib/http';
import { store } from '../../lib/crm';

export const prerender = false;

export const GET: APIRoute = () => json(200, { ok: store.stages().length > 0 });
