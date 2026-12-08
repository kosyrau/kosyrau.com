// POST /api/chat — streams the AI answer as NDJSON: {t:"text",v} · {t:"tool",name,input,result} · {t:"error"},
// and for the site's consultant {t:"chat",id} (the token of the dialog's deal in the CRM) · {t:"block",v} (cards, a form, a slider, questions)
import type { APIRoute } from 'astro';
import Anthropic from '@anthropic-ai/sdk';
import { ANTHROPIC_API_KEY } from 'astro:env/server';
import { isLang, langNames } from '../../i18n';
import { allow } from '../../lib/limit';
import { json, readJson, str } from '../../lib/http';
import { isMode, systemFor, agentTools, runAgentTool, consultantTools, catalogFor } from '../../lib/ai';
import { toBlock, hear, chatDeal } from '../../lib/chat';
import { store, arrived } from '../../lib/crm';

export const prerender = false;

const MAX_MESSAGES = 16;
const MAX_CHARS = 4000;
const MAX_TOOL_ROUNDS = 4;

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!ANTHROPIC_API_KEY) return json(503, { error: 'not_configured' });
  // public endpoint that spends money: cap calls per visitor
  if (!allow(`chat:${clientAddress}`, 40)) return json(429, { error: 'rate_limited' });

  const body = await readJson(request, 80_000);
  const { mode, lang, messages: raw, chat, page } = body ?? {};
  if (!isMode(mode) || !isLang(lang) || !Array.isArray(raw)) return json(400, { error: 'bad_request' });

  const messages: Anthropic.Beta.BetaMessageParam[] = raw
    .slice(-MAX_MESSAGES)
    .filter((m) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  while (messages[0]?.role === 'assistant') messages.shift(); // the API needs a user message first
  const asked = messages.at(-1);
  if (asked?.role !== 'user') return json(400, { error: 'bad_request' });

  // The consultant's dialog is kept in the CRM: a deal from the visitor's first message on, every turn in its feed.
  // The CRM failing must not cost the visitor the answer.
  let deal: ReturnType<typeof hear> | undefined;
  if (mode === 'consultant') {
    try {
      // a new deal with every message would flood the board: past a few new dialogs an hour from one address
      // the visitor is still answered, the dialog is just not kept
      if (chatDeal(store, chat) || allow(`chat-new:${clientAddress}`, 6)) {
        deal = hear(store, { token: chat, text: asked.content as string, lang, page: /^\/[\w\-./]*$/.test(str(page, 200)) ? str(page, 200) : '/' });
        if (deal.fresh) arrived(deal.id, 'New chat conversation');
      }
    } catch (err) {
      console.error('[chat] dialog not saved:', String(err));
    }
  }
  const catalog = catalogFor(lang);

  const client = new Anthropic({ apiKey: ANTHROPIC_API_KEY });
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (event: unknown) => controller.enqueue(encoder.encode(JSON.stringify(event) + '\n'));
      // what the consultant said and showed, for the deal's feed
      const said: string[] = [];
      if (deal) send({ t: 'chat', id: deal.token });
      try {
        for (let round = 0; round <= MAX_TOOL_ROUNDS; round++) {
          const run = client.beta.messages.stream(
            {
              model: 'claude-opus-5-5',
              // deliberately capped: short answers on an anonymous public endpoint
              max_tokens: 4000,
              output_config: { effort: mode === 'audit' ? 'medium' : 'low' },
              cache_control: { type: 'ephemeral' },
              system: systemFor(mode, langNames[lang]),
              messages,
              ...(mode === 'agent' ? { tools: agentTools } : mode === 'consultant' ? { tools: consultantTools } : {}),
              // if a safety classifier declines, the API retries on the fallback model in the same call
              betas: ['server-side-fallback-2026-07-01'],
              fallbacks: 'default',
            },
            { signal: request.signal },
          );
          run.on('text', (delta) => send({ t: 'text', v: delta }));
          const message = await run.finalMessage();
          if (message.stop_reason === 'refusal') {
            send({ t: 'error' });
            break;
          }
          said.push(...message.content.flatMap((b) => (b.type === 'text' && b.text.trim() ? [b.text.trim()] : [])));
          if (message.stop_reason !== 'tool_use') break;

          // run every requested tool and return all results in one user message
          messages.push({ role: 'assistant', content: message.content });
          const results: Anthropic.Beta.BetaToolResultBlockParam[] = [];
          for (const block of message.content) {
            if (block.type !== 'tool_use') continue;
            if (mode === 'consultant') {
              // the model only names what to show: the block is built from the site's data and checked before it goes out
              const shown = toBlock(block.name, block.input, catalog);
              if (shown) send({ t: 'block', v: shown });
              if (shown?.note) said.push(shown.note);
              results.push({ type: 'tool_result', tool_use_id: block.id, content: shown ? 'shown' : 'not shown: nothing on the site matches this input', is_error: !shown });
              continue;
            }
            const result = runAgentTool(block.name, block.input);
            send({ t: 'tool', name: block.name, input: block.input, result });
            results.push({ type: 'tool_result', tool_use_id: block.id, content: JSON.stringify(result) });
          }
          messages.push({ role: 'user', content: results });
        }
      } catch (err) {
        if (!request.signal.aborted) {
          const what = err instanceof Anthropic.APIError ? `${err.status} ${err.message}` : String(err);
          console.error('[chat]', what);
          send({ t: 'error' });
        }
      }
      try {
        if (deal && said.length) store.say(deal.id, 'chat_bot', said.join('\n'));
      } catch (err) {
        console.error('[chat] answer not saved:', String(err));
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: { 'content-type': 'application/x-ndjson; charset=utf-8', 'cache-control': 'no-store', 'x-accel-buffering': 'no' },
  });
};
