// POST /api/lead — contact form → the built-in CRM (+ optional automation webhook)
import type { APIRoute } from 'astro';
import { allow } from '../../lib/limit';
import { json, readJson, str } from '../../lib/http';
import { store, notify, arrived } from '../../lib/crm';

export const prerender = false;

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!allow(`lead:${clientAddress}`, 6)) return json(429, { error: 'rate_limited' });
  const b = await readJson(request);
  if (!b) return json(400, { error: 'bad_request' });
  if (str(b.website, 10)) return json(200); // honeypot filled → a bot; pretend it worked

  const lead = {
    name: str(b.name, 120),
    email: str(b.email, 200),
    company: str(b.company, 200),
    message: str(b.message, 5000),
    service: str(b.service, 40),
    lang: str(b.lang, 5),
    at: new Date().toISOString(),
  };
  if (!lead.name || !lead.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return json(400, { error: 'bad_request' });

  // Never report success for a request that was not saved: the visitor is told to try another channel.
  try {
    const id = store.addLead({ ...lead, source: 'form' });
    notify({ type: 'lead', id, ...lead });
    arrived(id, 'Новая заявка с сайта');
    return json(200);
  } catch (err) {
    console.error('[lead] not saved:', String(err), JSON.stringify(lead));
    return json(500, { error: 'not_saved' });
  }
};
