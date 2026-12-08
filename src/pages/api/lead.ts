// POST /api/lead — contact form → the built-in CRM (+ optional automation webhook)
import type { APIRoute } from 'astro';
import { allow } from '../../lib/limit';
import { json, readJson, str } from '../../lib/http';
import { store, notify, arrived } from '../../lib/crm';
import { chatDeal } from '../../lib/chat';
import { firstTouch } from '../../lib/inbox';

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
    // the form inside the consultant's chat: the dialog's own deal gets the contact, and the form is one more line of its feed
    const chat = chatDeal(store, b.chat);
    if (chat) {
      store.identify(chat, lead);
      store.say(chat, 'chat_in', `Form in chat · ${lead.name}, ${lead.email}\n${lead.message}`);
    }
    const id = chat ?? store.addLead({ ...lead, source: b.chat ? 'chat' : 'form', ...firstTouch(b.first) });
    notify({ type: 'lead', id, ...lead });
    arrived(id, chat ? 'Request from chat' : 'New request from the website');
    return json(200);
  } catch (err) {
    console.error('[lead] not saved:', String(err), JSON.stringify(lead));
    return json(500, { error: 'not_saved' });
  }
};
