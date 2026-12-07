// POST /api/tg — Telegram's webhook: what people write to the bot goes to the CRM
import type { APIRoute } from 'astro';
import { json, readJson } from '../../lib/http';
import { same } from '../../lib/auth';
import { channels, tgSecret, telegramUpdate } from '../../lib/crm';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (!channels.tg || !same(request.headers.get('x-telegram-bot-api-secret-token') ?? '', tgSecret())) return json(403);
  const update = await readJson(request, 100_000);
  // 200 even when the answer to the sender failed: Telegram repeats anything else, and the message is already in the feed
  try {
    if (update) await telegramUpdate(update);
  } catch (err) {
    console.error('[telegram]', String(err));
  }
  return json(200);
};
