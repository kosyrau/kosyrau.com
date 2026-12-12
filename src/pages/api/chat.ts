// POST /api/chat — streams the AI answer as NDJSON: {t:"text",v} · {t:"tool",name,input,result} · {t:"error"},
// and for the site's consultant {t:"chat",id} (the token of the dialog's deal in the CRM) · {t:"block",v} (cards, a form, a slider, questions)
// GET /api/chat — what every page needs before the chat opens: is it on, its starter questions, its calendar (the CRM's AI Command Center)
import type { APIRoute } from 'astro';
import Anthropic from '@anthropic-ai/sdk';
import { ANTHROPIC_API_KEY } from 'astro:env/server';
import { isLang, langFrom, langNames } from '../../i18n';
import { allow } from '../../lib/limit';
import { json, readJson, str } from '../../lib/http';
import { isMode, systemFor, agentTools, runAgentTool, consultantFor } from '../../lib/ai';
import { toBlock, hear, chatDeal, type Block } from '../../lib/chat';
import { store, arrived } from '../../lib/crm';
import { MODELS, publicSettings, settings } from '../../lib/assistant';
import { answersOf, briefOf, saveQuiz, summaryOf } from '../../lib/quiz';
import { day } from '../../lib/db';
import { site } from '../../data/site';

export const prerender = false;

export const GET: APIRoute = ({ url }) => json(200, publicSettings(settings(store), site.calLink, langFrom(url.searchParams.get('lang') ?? undefined)));

const MAX_MESSAGES = 16;
const MAX_CHARS = 4000;
const MAX_TOOL_ROUNDS = 4;

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!ANTHROPIC_API_KEY) return json(503, { error: 'not_configured' });
  // public endpoint that spends money: cap calls per visitor
  if (!allow(`chat:${clientAddress}`, 40)) return json(429, { error: 'rate_limited' });

  const body = await readJson(request, 80_000);
  const { mode, lang, messages: raw, chat, page, first, quiz: rawQuiz } = body ?? {};
  if (!isMode(mode) || !isLang(lang) || !Array.isArray(raw)) return json(400, { error: 'bad_request' });

  // the consultant runs on the owner's settings; switched off in the CRM, it does not answer
  const set = mode === 'consultant' ? settings(store) : undefined;
  if (set && !set.on) return json(503, { error: 'off' });

  const messages: Anthropic.Beta.BetaMessageParam[] = raw
    .slice(-MAX_MESSAGES)
    .filter((m) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  while (messages[0]?.role === 'assistant') messages.shift(); // the API needs a user message first
  const asked = messages.at(-1);
  if (asked?.role !== 'user') return json(400, { error: 'bad_request' });
  // the quiz's last answer: the browser sends option ids, the model hears the answers and what fits (lib/quiz.ts)
  // (the quiz switched off in the CRM meanwhile: its summary line is answered as a plain message)
  const quiz = rawQuiz !== undefined && set?.widgets.quiz.on ? answersOf(rawQuiz) : null;
  if (rawQuiz !== undefined && set?.widgets.quiz.on && !quiz) return json(400, { error: 'bad_request' });

  // The consultant's dialog is kept in the CRM: a deal from the visitor's first message on, every turn in its feed.
  // The CRM failing must not cost the visitor the answer.
  let deal: ReturnType<typeof hear> | undefined;
  if (mode === 'consultant') {
    try {
      // a new deal with every message would flood the board: past a few new dialogs an hour from one address
      // the visitor is still answered, the dialog is just not kept
      if (chatDeal(store, chat) || allow(`chat-new:${clientAddress}`, 6)) {
        deal = hear(store, { token: chat, text: quiz ? `Quiz · ${summaryOf(quiz)}` : (asked.content as string), lang, page: /^\/[\w\-./]*$/.test(str(page, 200)) ? str(page, 200) : '/', first });
        if (deal.fresh) arrived(deal.id, 'New chat conversation');
        if (quiz) saveQuiz(store, deal.id, quiz, day());
      }
    } catch (err) {
      console.error('[chat] dialog not saved:', String(err));
    }
  }
  if (quiz) asked.content = briefOf(quiz, new Set(set!.hidden));
  const consultant = set && consultantFor(set, lang);
  const model = set?.model ?? 'claude-opus-5-5';
  // after the quiz the answer shows the case's project card at most: the offer under it comes by itself (below)
  const tools = consultant ? consultant.tools.filter((x) => !quiz || x.name === 'show_cards') : mode === 'agent' ? agentTools : [];
  const allowed = new Set(tools.map((x) => x.name));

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
              model,
              // deliberately capped: short answers on an anonymous public endpoint
              max_tokens: 4000,
              output_config: { effort: set?.effort ?? (mode === 'audit' ? 'medium' : 'low') },
              cache_control: { type: 'ephemeral' },
              system: consultant ? consultant.system : systemFor(mode as Exclude<typeof mode, 'consultant'>, langNames[lang]),
              messages,
              ...(tools.length ? { tools } : {}),
              // if a safety classifier declines, the API retries on the fallback model in the same call (Haiku has no fallback)
              ...(MODELS.find((m) => m.id === model)?.fallback !== false ? { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' as const } : {}),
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
          let missed = false; // a block the consultant named could not be shown: it hears so and may say something else
          for (const block of message.content) {
            if (block.type !== 'tool_use') continue;
            if (consultant) {
              // the model only names what to show: the block is built from the site's data and checked before it goes out;
              // a block the owner switched off is never shown
              const project = (block.input as { kind?: unknown } | null)?.kind === 'project';
              const shown = allowed.has(block.name) && (!quiz || project) ? toBlock(block.name, block.input, consultant.catalog) : null;
              if (shown) send({ t: 'block', v: shown });
              if (shown?.note) said.push(shown.note);
              if (!shown && !quiz) missed = true; // after the quiz a card it may not show is just left out: the offer follows
              results.push({ type: 'tool_result', tool_use_id: block.id, content: shown ? 'shown' : 'not shown: nothing on the site matches this input', is_error: !shown });
              continue;
            }
            const result = runAgentTool(block.name, block.input);
            send({ t: 'tool', name: block.name, input: block.input, result });
            results.push({ type: 'tool_result', tool_use_id: block.id, content: JSON.stringify(result) });
          }
          // the consultant wrote its answer and then put its blocks under it: the answer is complete, a second call would only add
          // seconds and a line after the blocks. Its blocks are kept as notes in the next turn's context, so nothing is left dangling.
          if (consultant && !missed && message.content.some((b) => b.type === 'text' && b.text.trim())) break;
          messages.push({ role: 'user', content: results });
        }
        if (quiz && consultant) {
          // the quiz ends on the offer: five personal ideas from Vitali (the form in the chat, /api/lead), or a 15-minute call
          const offer: Block = { type: 'ideas', about: { business: quiz.business, goal: quiz.goal, hours: quiz.hours }, cal: consultant.catalog.booking, note: '[offer shown: 5 personal ideas from Vitali, or a 15-minute call]' };
          send({ t: 'block', v: offer });
          said.push(offer.note);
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
