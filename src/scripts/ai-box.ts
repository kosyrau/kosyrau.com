// Client side of <ai-box>: sends the conversation to /api/chat and renders the NDJSON stream.
// The site's consultant also gets blocks to show under its answer: cards, a request form, a slider, questions to press.
import type { Block } from '../lib/chat';
import { leaks, roi } from '../lib/roi';
import { dueOf } from '../lib/ideas';
import { hit } from './hit';
import { reachIn } from './reach';

/** `ctx` stands for the blocks shown with an answer when the conversation goes back to the model */
type Msg = { role: 'user' | 'assistant'; content: string; ctx?: string; blocks?: Block[] };
type Ev = { t: 'text'; v: string } | { t: 'tool'; name: string; input: unknown; result: unknown } | { t: 'chat'; id: string } | { t: 'block'; v: Block } | { t: 'error' };

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, className = '', textContent = '') => Object.assign(document.createElement(tag), { className, textContent });

const still = () => document.documentElement.hasAttribute('data-still') || matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Words of an answer as they stream in: the model sends them in bursts, the bubble shows them at an even pace, each piece fading in.
 * The pace follows the backlog (it never lags a fast answer by more than a few frames); with reduced motion or a hidden tab the text
 * goes in as it comes. `end()` resolves once the last word is on screen; `flush()` puts the rest at once.
 */
function typer(node: HTMLElement, moved: () => void) {
  let queue = '';
  let frame = 0;
  let ended: (() => void) | undefined;
  const settle = () => !queue && !frame && ended?.();
  const flush = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    if (queue) node.append(queue);
    queue = '';
    moved();
    settle();
  };
  const tick = () => {
    frame = 0;
    if (!queue) return void settle();
    // about 6 frames to catch up, never slower than ~60 characters a second; cut at the end of a word
    let n = Math.max(1, Math.ceil(queue.length / 6));
    const space = queue.slice(n).search(/\s/);
    n = space < 0 ? (queue.length - n < 12 ? queue.length : n) : n + space + 1;
    node.append(Object.assign(document.createElement('span'), { className: 'ai-w', textContent: queue.slice(0, n) }));
    queue = queue.slice(n);
    moved();
    frame = requestAnimationFrame(tick);
  };
  return {
    push(text: string) {
      queue += text;
      if (still() || document.hidden) return flush();
      frame ||= requestAnimationFrame(tick);
    },
    flush,
    end: () => new Promise<void>((done) => {
      ended = done;
      if (document.hidden) flush(); // no frames in a hidden tab
      else settle();
    }),
  };
}

/**
 * Dictation in a chat's composer, as in Claude's app: the mic starts it, the words come into the field as they are said, a level
 * line and the time run under them; stop keeps the text to edit, send sends it at once. Uses the browser's own speech recognition
 * (Chrome, Edge, Safari); where there is none the mic stays hidden. Returns the stop, for a send.
 */
function dictation(form: HTMLFormElement, field: HTMLTextAreaElement, lang: string, grow: () => void) {
  const w = window as any;
  const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
  const found = form.querySelector<HTMLButtonElement>('.ai-mic');
  if (!SR || !found) return () => {};
  const mic = found;
  mic.hidden = false;
  const bars = [...form.querySelectorAll<HTMLElement>('.ai-wave i')];
  const time = form.querySelector<HTMLElement>('.ai-time')!;
  const hint = field.placeholder;
  // Chrome on Android repeats words in continuous mode, so there each phrase is its own session, restarted at its end
  const android = /Android/i.test(navigator.userAgent);
  let sr: any;
  let on = false;
  let before = ''; // what was in the field already
  let kept = ''; // phrases of the sessions that ended
  let loud = 0; // until when the fallback line shows speech
  let started = 0;
  let run = 0; // which recording a late microphone stream belongs to
  let timer = 0;
  let audio: { stream: MediaStream; ctx: AudioContext; an: AnalyserNode } | undefined;
  const levels: number[] = bars.map(() => 0);
  let now = ''; // what the running session has heard
  // the language listened for: the browser hears one at a time and cannot tell them apart. First the browser's own (what the visitor
  // most likely speaks, even on a page they read in another language), then the page's, then the site's other languages; a tap on
  // the chip goes to the next, and the choice is remembered
  const site: Record<string, string> = { en: 'en-US', ru: 'ru-RU', es: 'es-ES', de: 'de-DE', fr: 'fr-FR' };
  const tongues = [...navigator.languages, site[lang] ?? lang, ...Object.values(site)].filter(
    (l, i, all) => all.findIndex((m) => m.slice(0, 2).toLowerCase() === l.slice(0, 2).toLowerCase()) === i,
  );
  let speech = localStorage.getItem('ai:speech') ?? tongues[0];
  const chip = form.querySelector<HTMLButtonElement>('.ai-lang')!;
  const names = new Intl.DisplayNames([lang], { type: 'language' });
  const paint = () => {
    chip.textContent = speech.slice(0, 2).toUpperCase();
    chip.title = chip.ariaLabel = `${chip.dataset.label}: ${names.of(speech.slice(0, 2)) ?? speech}`;
  };
  paint();
  chip.addEventListener('click', () => {
    speech = tongues[(tongues.findIndex((l) => l.slice(0, 2) === speech.slice(0, 2)) + 1) % tongues.length];
    localStorage.setItem('ai:speech', speech);
    paint();
    if (!on) return;
    // listen again in the new language; what was heard stays
    kept = join(kept, now);
    now = '';
    (sr.onend = sr.onresult = sr.onerror = null), sr.abort();
    listen();
  });
  const join = (...parts: string[]) => parts.map((p) => p.trim()).filter(Boolean).join(' ');

  const listen = () => {
    sr = new SR();
    sr.lang = speech;
    sr.continuous = !android;
    sr.interimResults = true;
    sr.onresult = (e: any) => {
      now = join(...[...e.results].map((r: any) => r[0].transcript));
      field.value = join(before, kept, now);
      grow();
      field.scrollTop = field.scrollHeight;
      loud = performance.now() + 400;
    };
    sr.onerror = (e: any) => {
      if (e.error !== 'not-allowed' && e.error !== 'service-not-allowed' && e.error !== 'audio-capture') return; // no-speech, aborted: onend decides
      field.placeholder = field.dataset.off!;
      end();
    };
    sr.onend = () => {
      kept = join(kept, now);
      now = ''; // the same recognizer starts again with no results
      if (on) sr.start(); // the browser stops after a pause: keep listening until the visitor stops
    };
    sr.start();
  };

  // the level line moves right to left, one bar every 70 ms: the microphone's level on a computer; on a phone (where a second use
  // of the microphone can stop the recognition) a lively line while words come and a low one between them
  const tick = () => {
    if (!on) return;
    let l: number;
    if (audio) {
      const data = new Uint8Array(audio.an.fftSize);
      audio.an.getByteTimeDomainData(data);
      let sum = 0;
      for (const v of data) sum += ((v - 128) / 128) ** 2;
      l = Math.min(1, Math.sqrt(sum / data.length) * 4);
    } else l = performance.now() < loud ? 0.35 + Math.random() * 0.6 : Math.random() * 0.12;
    levels.push(l);
    levels.shift();
    bars.forEach((b, i) => b.style.setProperty('--l', levels[i].toFixed(2)));
    const s = Math.floor((Date.now() - started) / 1000);
    time.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    timer = window.setTimeout(tick, 70);
  };

  const start = async () => {
    on = true;
    const mine = ++run;
    before = field.value;
    kept = '';
    now = '';
    started = Date.now();
    levels.fill(0);
    form.toggleAttribute('data-rec', true);
    mic.setAttribute('aria-pressed', 'true');
    mic.setAttribute('aria-label', mic.dataset.stop!);
    mic.title = mic.dataset.stop!;
    field.placeholder = field.dataset.listening!;
    try {
      listen();
    } catch {
      return end();
    }
    tick();
    if (matchMedia('(pointer: fine)').matches && navigator.mediaDevices?.getUserMedia)
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (!on || mine !== run) return stream.getTracks().forEach((t) => t.stop()); // stopped, or a newer recording started meanwhile
        const ctx = new AudioContext();
        const an = ctx.createAnalyser();
        an.fftSize = 512;
        ctx.createMediaStreamSource(stream).connect(an);
        audio = { stream, ctx, an };
      } catch {} // no levels then: the fallback line
  };

  function end() {
    if (!on) return;
    on = false;
    clearTimeout(timer);
    if (sr) (sr.onend = sr.onresult = sr.onerror = null), sr.abort(); // the words on screen stay as they are
    audio?.stream.getTracks().forEach((t) => t.stop());
    audio?.ctx.close();
    audio = undefined;
    form.removeAttribute('data-rec');
    mic.setAttribute('aria-pressed', 'false');
    mic.setAttribute('aria-label', mic.dataset.run!);
    mic.title = mic.dataset.run!;
    if (field.placeholder === field.dataset.listening) field.placeholder = hint;
    grow();
  }

  mic.addEventListener('click', () => {
    if (on) {
      end();
      field.focus();
      field.setSelectionRange(field.value.length, field.value.length);
    } else start();
  });
  field.addEventListener('input', () => {
    end(); // typing takes over from the voice
    if (field.placeholder === field.dataset.off) field.placeholder = hint;
  });
  field.addEventListener('keydown', (e) => e.key === 'Escape' && on && (e.preventDefault(), e.stopPropagation(), end()));
  document.addEventListener('visibilitychange', () => document.hidden && end());
  form.closest('dialog')?.addEventListener('close', end);
  return end;
}

class AiBox extends HTMLElement {
  connectedCallback() {
    const log = this.querySelector<HTMLElement>('.ai-log')!;
    const form = this.querySelector<HTMLFormElement>('.ai-form')!;
    const field = form.elements.namedItem('q') as HTMLInputElement | HTMLTextAreaElement;
    const submit = form.querySelector<HTMLButtonElement>('[type=submit]')!;
    const { mode, lang } = this.dataset;
    const chat = 'chat' in this.dataset;
    const key = `ai:${mode}`;
    let history: Msg[] = [];
    // the consultant's dialog is a deal in the CRM: the server names it with the first answer
    let deal = sessionStorage.getItem(`${key}:deal`) ?? undefined;
    try {
      if (chat) history = JSON.parse(sessionStorage.getItem(key) ?? '[]');
    } catch {}
    const save = () => chat && sessionStorage.setItem(key, JSON.stringify(history.slice(-12)));

    // the view follows what comes, but during an answer only until the question reaches the top (a long answer is read from its
    // start, with no jump back at its end); a reader who scrolled meanwhile is left where they are
    let anchor = Infinity;
    let put = -1;
    let mark: HTMLElement | null = null; // the question, measured once the window shows (one asked from the bar comes before it opens)
    const down = () => {
      if (mark && log.clientHeight) (anchor = log.scrollTop + mark.getBoundingClientRect().top - log.getBoundingClientRect().top - 8), (mark = null);
      if (put >= 0 && Math.abs(log.scrollTop - put) > 4) return;
      log.scrollTop = Math.min(anchor, log.scrollHeight);
      if (anchor < Infinity) put = log.scrollTop;
    };
    const add = (cls: string, text = '') => {
      const p = el('p', `ai-msg ${cls}`, text);
      log.append(p);
      down();
      return p;
    };
    // an answer bubble that shows the "thinking" matrix until its first word
    const think = this.querySelector('template')!;
    const wait = () => {
      const p = add('ai-bot ai-typing');
      p.append(think.content.cloneNode(true));
      return p;
    };
    const copyOf = (name: string) => this.querySelector<HTMLTemplateElement>(`template[data-block=${name}]`)!.content.firstElementChild!.cloneNode(true) as HTMLElement;

    const usd = (n: number) => new Intl.NumberFormat(lang, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
    /** a line with a checkbox: what, and a figure on the right */
    const check = (text: string, figure: string, on = false) => {
      const row = el('label', 'ai-check');
      const box = Object.assign(document.createElement('input'), { type: 'checkbox', checked: on });
      row.append(box, el('span', '', text), el('span', 'ai-price', figure));
      return { row, box };
    };
    /** a slider with its value printed beside its name (the look of the consultant's slider and the Lab's calculator) */
    const range = (label: string, min: number, max: number, step: number, value: number) => {
      const wrap = el('label', 'ai-range');
      const head = el('span');
      const out = el('b');
      out.setAttribute('aria-hidden', 'true'); // the slider reads its own value out
      head.append(el('span', '', label), out);
      const input = Object.assign(document.createElement('input'), { type: 'range', min: String(min), max: String(max), step: String(step), value: String(value) });
      const paint = () => {
        out.textContent = (+input.value).toLocaleString(lang);
        input.style.setProperty('--p', String((+input.value - min) / (max - min)));
      };
      input.addEventListener('input', paint);
      paint();
      wrap.append(head, input);
      return { wrap, input };
    };

    // ── Cal.com: the booking calendar in the chat (one namespace for the page, loaded on first use) ──
    let calOpen: { node: HTMLElement; of: Msg; b: Block } | undefined;
    const cal = () => {
      const w = window as any;
      if (!w.Cal?.ns?.book) {
        // Cal.com's own embed loader: queues calls until embed.js has loaded
        (function (C: any, A: string, L: string) {
          const p = (a: any, ar: any) => a.q.push(ar);
          const d = C.document;
          C.Cal = C.Cal || function (...ar: any[]) {
            const c = C.Cal;
            if (!c.loaded) {
              c.ns = {};
              c.q = c.q || [];
              d.head.appendChild(d.createElement('script')).src = A;
              c.loaded = true;
            }
            if (ar[0] === L) {
              const api: any = function (...x: any[]) { p(api, x); };
              const ns = ar[1];
              api.q = api.q || [];
              if (typeof ns === 'string') {
                c.ns[ns] = c.ns[ns] || api;
                p(c.ns[ns], ar);
                p(c, ['initNamespace', ns]);
              } else p(c, ar);
              return;
            }
            p(c, ar);
          };
        })(w, 'https://app.cal.com/embed/embed.js', 'init');
        w.Cal('init', 'book', { origin: 'https://app.cal.com' });
        // the site's ink for the calendar's accent, in both themes
        w.Cal.ns.book('on', { action: 'linkReady', callback: () => log.querySelectorAll<HTMLElement>('.ai-cal').forEach((n) => (n.dataset.ready = '')) });
        // the event's details stay out: the chosen time is the line above the form
        w.Cal.ns.book('ui', { layout: 'month_view', hideEventTypeDetails: true, cssVarsPerTheme: { light: { 'cal-brand': '#062b8a' }, dark: { 'cal-brand': '#e9edf3' } } });
        // booked: the calendar gives way to a line of the dialog (the CRM hears of it from Cal.com's webhook)
        w.Cal.ns.book('on', {
          action: 'bookingSuccessfulV2',
          callback: (e: CustomEvent<{ data: { startTime?: string } }>) => {
            hit('booked');
            const at = e.detail.data?.startTime ? new Date(e.detail.data.startTime) : null;
            const line = this.dataset.booked!.replace('{when}', at && !Number.isNaN(+at) ? at.toLocaleString(lang, { dateStyle: 'long', timeStyle: 'short' }) : '');
            if (calOpen) {
              calOpen.of.blocks = calOpen.of.blocks?.filter((x) => x !== calOpen!.b);
              calOpen.node.remove();
              calOpen = undefined;
            }
            history.push({ role: 'assistant', content: line });
            add('ai-bot', line);
            save();
          },
        });
      }
      return w.Cal.ns.book;
    };
    let calNo = 0;

    // ── the qualifying quiz (lib/quiz.ts): questions with answers to tap, then the answers go to the consultant ──
    type QuizData = {
      of: string; back: string; done: string; time: string;
      steps: { id: string; s: string; q: string; hint: string; img: string; options: { id: string; l: string; h: string }[] }[];
      details: { q: string; hint: string; placeholder: string; img: string };
    };
    const quizData = (() => {
      try {
        return JSON.parse(this.querySelector('[data-quiz-data]')?.textContent || 'null') as QuizData | null;
      } catch {
        return null;
      }
    })();
    // the quiz keeps its answers and its step on its block, so a reload or a closed window resumes where the visitor was
    const quizSheet = (q: QuizData, b: Extract<Block, { type: 'quiz' }>, of: Msg) => {
      const node = el('div', 'ai-sheet ai-quiz');
      const chosen: Record<string, string> = (b.chosen ??= {});
      const total = q.steps.length; // the closing "anything to add?" is not one of the six questions
      const go = (to: number) => {
        b.at = Math.max(0, Math.min(total, to));
        save();
        paint(true);
      };
      const paint = (moved = false) => {
        const at = b.at ?? 0;
        const step = q.steps[at];
        const head = el('div', 'ai-quiz-head');
        const img = Object.assign(document.createElement('img'), { src: step?.img ?? q.details.img, alt: '', width: 72, height: 72 });
        const bar = el('span', 'ai-quiz-bar');
        bar.style.setProperty('--p', String(Math.min(1, (at + 1) / total)));
        const meta = el('span', 'ai-quiz-of', step ? q.of.replace('{n}', String(at + 1)).replace('{total}', String(total)) : '');
        const title = el('strong', '', step?.q ?? q.details.q);
        title.tabIndex = -1;
        const text = el('div');
        text.append(meta, bar, title, el('p', 'ai-note', step?.hint ?? q.details.hint));
        head.append(img, text);
        const foot = el('div', 'ai-quiz-foot');
        if (at) {
          const back = Object.assign(el('button', 'ai-quiz-back', `← ${q.back}`), { type: 'button' });
          back.addEventListener('click', () => go(at - 1));
          foot.append(back);
        } else foot.append(el('p', 'ai-note', q.time)); // opened from the bar the card is skipped: the first question says what comes at the end
        let body: HTMLElement;
        if (step) {
          body = el('div', 'ai-opts');
          let picked = false;
          for (const o of step.options) {
            const btn = Object.assign(el('button'), { type: 'button' });
            btn.setAttribute('aria-pressed', String(chosen[step.id] === o.id));
            btn.append(el('b', '', o.l), ...(o.h ? [el('span', '', o.h)] : []));
            btn.addEventListener('click', () => {
              if (picked) return; // a second tap during the short confirmation does not skip a question
              picked = true;
              chosen[step.id] = o.id;
              body.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === btn)));
              // the tapped answer lights up for a moment before the next question: the visitor sees what was taken
              setTimeout(() => go(at + 1), still() ? 0 : 220);
            });
            body.append(btn);
          }
        } else {
          body = el('div', 'ai-quiz-more');
          const area = Object.assign(document.createElement('textarea'), { rows: 3, maxLength: 400, placeholder: q.details.placeholder, value: chosen.details ?? '' });
          area.setAttribute('aria-label', q.details.q);
          area.addEventListener('input', () => ((chosen.details = area.value), save()));
          // Ctrl/Cmd+Enter sends, as the field is optional the button works with it empty too
          area.addEventListener('keydown', (e) => e.key === 'Enter' && (e.ctrlKey || e.metaKey) && finish(area.value.trim()));
          const send = Object.assign(el('button', 'btn btn-s', q.done), { type: 'button' });
          send.addEventListener('click', () => finish(area.value.trim()));
          body.append(area);
          foot.append(send);
        }
        node.replaceChildren(head, body, foot);
        if (moved && !still()) node.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 200, easing: 'ease-out' });
        // the keyboard follows the questions: a new question is read from its title
        if (node.isConnected) title.focus({ preventScroll: true });
        down();
      };
      const finish = (details: string) => {
        if (busy) return;
        // the visitor's line lists their answers, one a line; the server gets the option ids and decides the rest
        const said = [...q.steps.map((s) => `${s.s}: ${s.options.find((o) => o.id === chosen[s.id])!.l}`), ...(details ? [details] : [])].join('\n');
        of.blocks = of.blocks?.filter((x) => x !== b);
        node.remove();
        save();
        ask(said, { ...Object.fromEntries(q.steps.map((s) => [s.id, chosen[s.id]])), details });
      };
      paint();
      return node;
    };

    // the quiz's offer under its recommendation: what the visitor gets and for which of their answers, the form and the date;
    // or a 15-minute call. Sent, the form gives way to what happens next, kept on the block.
    const ideasSheet = (b: Extract<Block, { type: 'ideas' }>, of: Msg) => {
      const node = copyOf('ideas');
      const form = node.querySelector('form')!;
      const date = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString(lang, { weekday: 'short', day: 'numeric', month: 'long' });
      // what the ideas are for, in the visitor's words: the business, the task, the hours (a bare "5–15" says nothing, so with its unit)
      const why = quizData?.steps.flatMap((s) => {
        const o = b.about[s.id] !== 'unknown' && s.options.find((x) => x.id === b.about[s.id]);
        return o ? [s.id === 'hours' ? node.dataset.hours!.replace('{n}', o.l) : o.l] : [];
      }) ?? [];
      const tags = node.querySelector<HTMLElement>('.ai-ideas-for')!;
      tags.querySelector('b')!.textContent = why.join(' · ');
      tags.hidden = why.length < 2;
      const due = node.querySelector<HTMLElement>('[data-due]')!;
      due.textContent = due.dataset.due!.replace('{date}', date(dueOf(new Date())));
      const call = node.querySelector<HTMLElement>('.ai-ideas-call')!;
      call.hidden = !b.cal;
      call.querySelector('button')!.addEventListener('click', () => this.dispatchEvent(new Event('book')));
      const done = (sent: NonNullable<typeof b.sent>) => {
        const box = el('div', 'ai-ideas-done');
        box.tabIndex = -1;
        // the contact as one piece: a phone number does not break across lines
        const [before, after] = node.dataset.next!.replace('{date}', date(sent.due)).split('{contact}');
        const next = el('p', '', before);
        next.append(el('b', '', sent.contact), after ?? '');
        box.append(el('b', '', node.dataset.done), next, el('p', 'ai-note', node.dataset.after));
        form.replaceWith(box);
        node.classList.add('ai-ideas-sent'); // what the ideas are was read: what comes next takes its place
        return box;
      };
      if (b.sent) done(b.sent);
      const status = form.querySelector<HTMLElement>('.status')!;
      const button = form.querySelector<HTMLButtonElement>('[type=submit]')!;
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const reach = reachIn(form, node.dataset.bad!);
        if (!reach) return;
        button.disabled = true;
        status.dataset.state = '';
        status.textContent = button.dataset.sending!;
        let by = '';
        try {
          // "new": the dialog has no deal (the CRM did not save it), the request still says it came from the chat
          const body = { ...Object.fromEntries(new FormData(form)), kind: 'ideas', lang, chat: deal ?? 'new', first: localStorage.getItem('first') };
          const res = await fetch('/api/lead', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
          if (res.ok) by = ((await res.json()) as { due?: string }).due ?? dueOf(new Date());
        } catch {}
        if (!by) {
          status.dataset.state = 'err';
          status.textContent = status.dataset.failed!;
          button.disabled = false;
          return;
        }
        hit('ideas');
        b.sent = { contact: reach.email || reach.phone, due: by };
        b.note = `[the visitor asked for the 5 ideas: Vitali sends them by ${by}]`;
        of.ctx = of.blocks?.map((x) => x.note).filter(Boolean).join('\n');
        done(b.sent).focus({ preventScroll: true }); // the pressed button went with the form
        save();
      });
      return node;
    };

    /** A block of an answer, under its text. `of` is the answer it belongs to: a form that was sent leaves it. */
    const show = (b: Block, of: Msg, at = -1) => {
      let node: HTMLElement;
      if (b.type === 'cards') {
        const list = el('div', 'ai-cards');
        list.setAttribute('role', 'list');
        for (const c of b.items) {
          const card = el('div', 'ai-card');
          card.setAttribute('role', 'listitem');
          card.append(el('strong', '', c.title), el('span', 'ai-price', c.price), el('p', '', c.text), Object.assign(el('a', 'btn btn-ghost btn-s', c.cta), { href: c.href }));
          list.append(card);
        }
        // in the window the cards slide sideways, the next one peeking in; arrows for a mouse (a finger or a trackpad swipes)
        node = el('div', 'ai-slide');
        const go = [-1, 1].map((to) => {
          const btn = Object.assign(el('button', 'ai-slide-go'), { type: 'button' });
          btn.setAttribute('aria-label', (to < 0 ? this.dataset.cardsPrev : this.dataset.cardsNext) ?? '');
          btn.innerHTML = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${to < 0 ? 'M12 4.5 6.5 10l5.5 5.5' : 'M8 4.5l5.5 5.5L8 15.5'}"/></svg>`;
          btn.addEventListener('click', () => list.scrollBy({ left: to * list.firstElementChild!.clientWidth, behavior: still() ? 'instant' : 'smooth' }));
          return btn;
        });
        const ends = () => {
          go[0].disabled = list.scrollLeft < 2;
          go[1].disabled = list.scrollLeft + list.clientWidth > list.scrollWidth - 2;
        };
        list.addEventListener('scroll', ends, { passive: true });
        new ResizeObserver(ends).observe(list);
        node.append(list, ...go);
      } else if (b.type === 'suggest') {
        node = el('div', 'ai-chips');
        node.append(...b.items.map((q) => Object.assign(el('button', '', q), { type: 'button' })));
        node.querySelectorAll('button').forEach((q) => (q.dataset.ask = ''));
      } else if (b.type === 'slider') {
        node = copyOf('slider');
        const range = node.querySelector('input')!;
        const out = node.querySelector('b')!;
        const send = node.querySelector('button')!;
        node.querySelector('span span')!.textContent = b.label;
        Object.assign(range, { min: String(b.min), max: String(b.max), step: String(b.step), value: String(b.value) });
        // the hairline is inked up to the handle (--p, as on the Lab's calculator)
        const paint = () => {
          out.textContent = (+range.value).toLocaleString(lang);
          range.style.setProperty('--p', String((+range.value - b.min) / (b.max - b.min)));
        };
        range.addEventListener('input', paint);
        range.addEventListener('keydown', (e) => e.key === 'Enter' && send.click());
        send.addEventListener('click', () => ask(`${b.label}: ${out.textContent}`));
        paint();
      } else if (b.type === 'calc') {
        // what it costs: services once, plans a month, at the site's prices; and when the one-off part pays back
        const tx = b.text;
        node = el('div', 'ai-sheet');
        node.append(el('strong', '', tx.title));
        const lines = b.items.map((it) => ({ it, ...check(it.title, `${it.from ? `${tx.from} ` : ''}${usd(it.price)}${it.monthly ? ` ${tx.perMonth}` : ''}`, b.picked.includes(it.id)) }));
        node.append(...lines.map((l) => l.row));
        // where the sliders start is set in the CRM (a block kept from before that has no start)
        const hours = range(tx.hours, 1, 80, 1, b.start?.hours ?? 10);
        const rate = range(tx.rate, 5, 200, 5, b.start?.rate ?? 25);
        const sum = el('dl', 'ai-sum');
        const cell = (name: string) => {
          const dd = el('dd');
          sum.append(el('dt', '', name), dd);
          return dd;
        };
        const once = cell(tx.once), month = cell(tx.monthly), back = cell(tx.payback);
        const note = el('p', 'ai-note', tx.note);
        const go = Object.assign(el('button', 'btn btn-s', tx.discuss), { type: 'button' });
        node.append(hours.wrap, rate.wrap, sum, note, go);
        let said = '';
        const paint = () => {
          const on = lines.filter((l) => l.box.checked).map((l) => l.it);
          const from = on.some((x) => x.from && !x.monthly) ? `${tx.from} ` : '';
          const one = on.filter((x) => !x.monthly).reduce((s, x) => s + x.price, 0);
          const per = on.filter((x) => x.monthly).reduce((s, x) => s + x.price, 0);
          once.textContent = one ? `${from}${usd(one)}` : '—';
          month.textContent = per ? usd(per) : '—';
          // payback of the one-off part by the Lab's formula: one person's routine hours, 70% of them automated
          const pb = roi({ people: 1, hours: +hours.input.value, rate: +rate.input.value, share: 70, cost: one }).payback;
          back.textContent = !one ? '—' : Number.isFinite(pb) ? `${pb.toLocaleString(lang, { maximumFractionDigits: 1 })} ${tx.months}` : tx.never;
          for (const x of [hours.wrap, rate.wrap, note]) x.hidden = !one;
          go.disabled = !on.length;
          said = `${tx.mine}: ${on.map((x) => x.title).join(', ')}. ${tx.once}: ${once.textContent}; ${tx.monthly}: ${month.textContent}` + (one ? `; ${tx.payback}: ${back.textContent} (${tx.hours}: ${hours.input.value}, ${tx.rate}: ${rate.input.value})` : '');
        };
        node.addEventListener('input', paint);
        go.addEventListener('click', () => ask(said));
        paint();
      } else if (b.type === 'leaks') {
        // where the hours go: the ticked lines add up to a range of hours a week and the service that fits (lib/roi.ts)
        const tx = b.text;
        node = el('div', 'ai-sheet');
        node.append(el('strong', '', tx.title));
        const lines = b.tasks.map((task) => ({ task, ...check(task.text, `${task.hours[0]}–${task.hours[1]}`) }));
        node.append(...lines.map((l) => l.row));
        const verdict = el('p', 'ai-note');
        verdict.setAttribute('aria-live', 'polite');
        const go = Object.assign(el('button', 'btn btn-s', tx.cta), { type: 'button' });
        node.append(verdict, go);
        let said = '';
        const paint = () => {
          const on = lines.filter((l) => l.box.checked).map((l) => l.task);
          const v = leaks(on);
          go.hidden = !v;
          if (!v) return void (verdict.textContent = tx.empty);
          // the service that fits is not named when the owner keeps it out of the chat
          const fit = b.fits[v.service];
          verdict.textContent = `${tx.range}: ${v.lo}–${v.hi} ${tx.unit}.` + (fit ? ` ${tx.fit}: ${fit.name}. ${fit.why}` : '');
          said = `${tx.checked}: ${on.map((x) => x.text).join('; ')}. ${tx.range}: ${v.lo}–${v.hi} ${tx.unit}` + (fit ? `. ${tx.fit}: ${fit.name}` : '');
        };
        node.addEventListener('change', paint);
        go.addEventListener('click', () => ask(said));
        paint();
      } else if (b.type === 'quiz') {
        if (!quizData) return;
        // one quiz at a time: one the consultant opens again replaces the unfinished one
        log.querySelectorAll('.ai-quiz').forEach((n) => n.remove());
        history.forEach((m) => m.blocks && m !== of && (m.blocks = m.blocks.filter((x) => x.type !== 'quiz')));
        node = quizSheet(quizData, b, of);
      } else if (b.type === 'ideas') {
        node = ideasSheet(b, of);
      } else if (b.type === 'booking') {
        // day and time in one view: Cal.com's open slots as a strip of days over a grid of times; a time picked opens
        // Cal.com's own form on that slot (name, email, confirm). Any trouble with the slots: Cal.com's month calendar.
        node = el('div', 'ai-cal');
        node.id = `ai-cal-${++calNo}`;
                // until it is ready: a loading line, and the Cal.com page for a calendar that does not come (a blocker, no network)
        const loading = el('div', 'ai-cal-wait');
        loading.append(think.content.cloneNode(true), Object.assign(el('a', 'link', this.dataset.calPage), { href: `https://cal.com/${b.link}`, target: '_blank', rel: 'noopener' }));
        loading.querySelector('.think-label')!.textContent = this.dataset.calLoading!;
        node.append(loading);
        log.append(node);
        calOpen = { node, of, b };
        const embed = (extra: Record<string, string>) => {
          const box = el('div');
          box.id = `ai-cal-${++calNo}`;
          node.append(box);
          cal()('inline', { elementOrSelector: `#${box.id}`, calLink: b.link, config: { theme: document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light', ...(deal ? { 'metadata[chat]': deal } : {}), ...extra } });
          return box;
        };
        const month = () => embed({ layout: 'month_view' });
        const [user, slug] = b.link.split('/');
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const from = new Date();
        const to = new Date(+from + 21 * 864e5);
        const day = (d: string) => new Date(`${d}T12:00:00`);
        fetch(`https://api.cal.com/v2/slots?username=${encodeURIComponent(user)}&eventTypeSlug=${encodeURIComponent(slug)}&start=${from.toISOString()}&end=${to.toISOString()}&timeZone=${encodeURIComponent(tz)}`, { headers: { 'cal-api-version': '2024-09-04' } })
          .then((r) => (r.ok ? r.json() : Promise.reject()))
          .then(({ data }: { data: Record<string, { start: string }[]> }) => {
            const days = Object.entries(data).filter(([, s]) => s.length).slice(0, 14);
            if (!days.length || !slug) throw 0;
            cal(); // Cal.com's script loads while a time is chosen
            const pick = el('div', 'ai-sheet ai-pick');
            const strip = el('div', 'ai-days');
            const times = el('div', 'ai-times');
            const chosen = el('p', 'ai-chosen');
            const again = Object.assign(el('button', 'link', this.dataset.calAgain), { type: 'button' });
            let form: HTMLElement | undefined;
            const showDay = (i: number) => {
              strip.querySelectorAll('button').forEach((x, j) => x.setAttribute('aria-pressed', String(i === j)));
              times.replaceChildren(
                ...days[i][1].map(({ start }) => {
                  const at = new Date(start);
                  const btn = Object.assign(el('button', '', at.toLocaleTimeString(lang, { hour: 'numeric', minute: '2-digit' })), { type: 'button' });
                  btn.addEventListener('click', () => {
                    chosen.firstChild!.textContent = `${at.toLocaleString(lang, { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })} · `;
                    pick.hidden = true;
                    chosen.hidden = false;
                    form?.remove();
                    form = embed({ date: days[i][0], month: days[i][0].slice(0, 7), slot: at.toISOString() });
                  });
                  return btn;
                }),
              );
            };
            days.forEach(([d], i) => {
              const btn = Object.assign(el('button'), { type: 'button' });
              btn.append(el('span', '', day(d).toLocaleDateString(lang, { weekday: 'short' })), el('b', '', day(d).toLocaleDateString(lang, { day: 'numeric', month: 'short' })));
              btn.addEventListener('click', () => showDay(i));
              strip.append(btn);
            });
            pick.append(strip, times, el('p', 'ai-note', this.dataset.calTz!.replace('{tz}', tz.replace(/_/g, ' '))));
            chosen.append('', again);
            chosen.hidden = true;
            again.addEventListener('click', () => {
              form?.remove();
              form = undefined;
              chosen.hidden = true;
              pick.hidden = false;
            });
            loading.remove();
            node.classList.add('ai-cal-pick');
            node.prepend(pick, chosen);
            showDay(0);
          })
          .catch(month);
      } else {
        const lead = (node = copyOf('form')) as HTMLFormElement;
        const status = lead.querySelector<HTMLElement>('.status')!;
        const button = lead.querySelector<HTMLButtonElement>('[type=submit]')!;
        (lead.elements.namedItem('message') as HTMLTextAreaElement).value = b.need;
        (lead.elements.namedItem('service') as HTMLInputElement).value = b.service;
        lead.addEventListener('submit', async (e) => {
          e.preventDefault();
          if (!reachIn(lead, lead.dataset.bad!)) return;
          button.disabled = true;
          status.dataset.state = '';
          status.textContent = button.dataset.sending!;
          let ok = false;
          try {
            // "new": the dialog has no deal (the CRM did not save it), the request still says it came from the chat
            const body = { ...Object.fromEntries(new FormData(lead)), lang, chat: deal ?? 'new', first: localStorage.getItem('first') };
            ok = (await fetch('/api/lead', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })).ok;
          } catch {}
          if (!ok) {
            status.dataset.state = 'err';
            status.textContent = status.dataset.failed!;
            button.disabled = false;
            return;
          }
          hit('sent');
          // sent: the form gives way to a line of the dialog, which the consultant reads too
          of.blocks = of.blocks?.filter((x) => x !== b);
          lead.remove();
          history.push({ role: 'assistant', content: lead.dataset.sent! });
          add('ai-bot', lead.dataset.sent!);
          field.focus(); // the pressed button went with the form
          save();
        });
      }
      // a block of the answer being given rises in after its words, one after another (at: its place among them)
      if (at >= 0) node.classList.add('ai-in'), node.style.setProperty('--i', String(at));
      log.append(node);
      down();
    };

    // the log as it stands before any conversation: a new conversation starts from it again
    let blank = [...log.childNodes].map((n) => n.cloneNode(true));
    // the CRM's settings for the empty chat (Base.astro): the owner's greeting and starter questions (an empty one keeps the translation), or none;
    // now and in every new conversation
    this.addEventListener('settings', (e) => {
      const c = (e as CustomEvent<{ starters: boolean; quiz?: boolean; hello?: string; questions?: string[] }>).detail;
      const greeting = (nodes: Node[]) => nodes.find((n): n is Element => n instanceof Element && n.matches('.ai-bot'));
      const chips = (nodes: Node[]) => nodes.find((n): n is Element => n instanceof Element && n.matches('[data-starters]'));
      for (const nodes of [blank, [...log.childNodes]]) {
        if (c.hello) greeting(nodes)?.replaceChildren(c.hello);
        chips(nodes)?.querySelectorAll('button').forEach((b, i) => c.questions?.[i] && (b.textContent = c.questions[i]));
      }
      if (c.quiz === false) {
        log.querySelector('[data-quiz-intro]')?.remove();
        blank = blank.filter((n) => !(n instanceof Element && n.matches('[data-quiz-intro]')));
      }
      if (!c.starters) {
        chips([...log.childNodes])?.remove();
        blank = blank.filter((n) => n !== chips(blank));
      }
    });

    history.forEach((m) => {
      if (m.content) add(m.role === 'user' ? 'ai-user' : 'ai-bot', m.content);
      m.blocks?.forEach((b) => show(b, m));
    });
    if (history.length) log.querySelectorAll('[data-starters], [data-quiz-intro]').forEach((n) => n.remove());

    // example chips put a ready prompt into the field (the Lab) or ask it at once (the consultant); a button copies the answer
    this.addEventListener('click', (e) => {
      const hit = (e.target as Element).closest<HTMLElement>('[data-ask], [data-fill], [data-copy], [data-quiz]');
      if (!hit) return;
      if (hit.dataset.quiz !== undefined) return startQuiz();
      if (hit.dataset.ask !== undefined) return void ask(hit.textContent!);
      if (hit.dataset.fill !== undefined) {
        field.value = hit.dataset.fill;
        grow();
        field.focus();
        return;
      }
      // shortcut: no fallback where the Clipboard API is missing (plain http), the button then does nothing; add one if the site is ever served without TLS
      navigator.clipboard?.writeText(log.innerText).then(() => {
        hit.dataset.label ??= hit.textContent!;
        hit.textContent = hit.dataset.done!;
        setTimeout(() => (hit.textContent = hit.dataset.label!), 1600);
      });
    });

    // busy: an answer is coming. The chat's button then stops it; the Lab's one-shot tools just wait.
    const stoppable = submit.dataset.stop !== undefined;
    let busy = false;
    let stop: AbortController | undefined;
    let turn = 0; // a new conversation leaves the answer still coming behind
    let typing: ReturnType<typeof typer> | undefined;
    const setBusy = (on: boolean) => {
      busy = on;
      // a screen reader hears the answer once it is whole, not piece by piece
      log.setAttribute('aria-busy', String(on));
      if (!on) (anchor = Infinity), (put = -1), (mark = null);
      if (!stoppable) return void (submit.disabled = on);
      submit.toggleAttribute('data-busy', on);
      submit.setAttribute('aria-label', on ? submit.dataset.stop! : submit.dataset.run!);
    };
    submit.addEventListener('click', (e) => {
      if (!busy) return;
      e.preventDefault(); // no form check: the field may be empty
      stop?.abort();
    });

    // the chat's field is one line that grows with the text, up to a few lines (max-height in CSS)
    const grow = () => {
      if (!chat) return;
      field.style.height = '';
      field.style.height = `${field.scrollHeight}px`;
    };
    field.addEventListener('input', grow);
    // Enter sends, Shift+Enter starts a new line; not while an input method is composing a word
    if (chat)
      field.addEventListener('keydown', (e) => {
        if (!(e instanceof KeyboardEvent) || e.key !== 'Enter' || e.shiftKey || e.isComposing) return;
        e.preventDefault();
        if (!busy && field.value.trim()) form.requestSubmit();
      });

    const hush = chat ? dictation(form, field as HTMLTextAreaElement, lang!, grow) : () => {};

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      hush(); // send pressed while recording: what was said so far goes
      if (busy) return;
      const q = field.value;
      if (chat) field.value = '';
      grow();
      ask(q);
    });

    // a new conversation (the button in the Command Center's head): the dialog and its deal are forgotten, the next message opens a new one
    // "Book a call" anywhere on the site: the calendar opens in the chat as the assistant's line, no model call needed
    this.addEventListener('book', () => {
      hit('call');
      if (busy || calOpen?.node.isConnected) return calOpen?.node.scrollIntoView({ block: 'nearest' });
      // the visitor came for the call: the starter questions and the quiz card make way for the calendar (the quiz stays in the bar)
      log.querySelectorAll('[data-starters], [data-quiz-intro]').forEach((n) => n.remove());
      const m: Msg = { role: 'assistant', content: this.dataset.book!, blocks: [{ type: 'booking', link: this.dataset.cal!, note: '[booking calendar shown]' }] };
      m.ctx = m.blocks![0].note;
      history.push(m);
      add('ai-bot', m.content);
      show(m.blocks![0], m);
      save();
    });

    // "Sort out my task" in the empty chat: the quiz takes the place of the card, no model call needed
    const startQuiz = () => {
      if (busy || !quizData) return;
      hit('quiz');
      log.querySelectorAll('[data-starters], [data-quiz-intro]').forEach((n) => n.remove());
      const m: Msg = { role: 'assistant', content: '', blocks: [{ type: 'quiz', note: '[quiz shown]' }] };
      m.ctx = m.blocks![0].note;
      history.push(m);
      show(m.blocks![0], m); // the card alone: no empty answer bubble over it
      save();
    };
    // the quiz from the bar at the foot of the page (Base.astro); one already begun goes on where it stopped
    this.addEventListener('quiz', () => log.querySelector('.ai-quiz') || startQuiz());

    // a question from the bar at the foot of the page (Base.astro); while an answer still comes it waits in the field
    this.addEventListener('ask', (e) => {
      const q = (e as CustomEvent<string>).detail;
      if (!busy) return void ask(q);
      field.value = q;
      grow();
    });

    this.addEventListener('reset', () => {
      turn++;
      typing?.flush();
      stop?.abort();
      setBusy(false);
      history = [];
      deal = undefined;
      sessionStorage.removeItem(key);
      sessionStorage.removeItem(`${key}:deal`);
      log.replaceChildren(...blank.map((n) => n.cloneNode(true)));
      field.value = '';
      grow();
      field.focus();
    });

    const ask = async (text: string, quiz?: Record<string, string>) => {
      const q = text.trim();
      if (!q || busy) return;
      setBusy(true);
      if (!quiz) hit(mode === 'consultant' ? 'chat' : 'tool'); // the quiz is counted as it opens
      const gen = ++turn;
      stop = new AbortController();
      let mine: HTMLElement | undefined;
      if (chat) {
        // what was offered with the last answer is no longer on offer: the questions to press, a slider left alone
        const held = log.contains(document.activeElement);
        // (an unfinished quiz stays: a question asked meanwhile does not throw its answers away)
        log.querySelectorAll('.ai-chips, .ai-slider, [data-quiz-intro]').forEach((n) => n.remove());
        history.forEach((m) => m.blocks && (m.blocks = m.blocks.filter((b) => b.type !== 'suggest' && b.type !== 'slider')));
        if (held && !log.contains(document.activeElement)) log.focus({ preventScroll: true }); // the pressed button is gone: the keyboard stays in the chat
        mine = add('ai-user', q);
        mark = mine;
      } else {
        log.replaceChildren();
        history = [];
      }
      const discuss = this.querySelector<HTMLAnchorElement>('.ai-discuss');
      if (discuss) discuss.hash = `note=${encodeURIComponent(`${discuss.dataset.mine}: ${q}`)}`;
      const asked: Msg = { role: 'user', content: q };
      history.push(asked);

      let bubble = wait();
      let full = '';
      let gap = false; // a block came since the last word: the next words start a new line
      const answer: Msg = { role: 'assistant', content: '' };
      // the words come first: blocks wait until the whole answer is on screen, whichever the model sent first
      const held: Block[] = [];
      typing = typer(bubble, down);
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ mode, lang, chat: deal, page: location.pathname, first: deal ? undefined : localStorage.getItem('first'), quiz, messages: history.map((m) => ({ role: m.role, content: [m.content, m.ctx].filter(Boolean).join('\n') })) }),
          signal: stop.signal,
        });
        if (!res.ok || !res.body) throw new Error(res.status === 429 ? 'limit' : res.status === 503 ? 'offline' : 'failed');
        const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
        let buf = '';
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          buf += value;
          let i: number;
          while ((i = buf.indexOf('\n')) >= 0) {
            const line = buf.slice(0, i);
            buf = buf.slice(i + 1);
            if (!line) continue;
            const ev = JSON.parse(line) as Ev;
            if (ev.t === 'error') throw new Error('failed');
            if (ev.t === 'chat') {
              sessionStorage.setItem(`${key}:deal`, (deal = ev.id));
            } else if (ev.t === 'block') {
              (answer.blocks ??= []).push(ev.v);
              held.push(ev.v);
              gap = true;
            } else if (ev.t === 'text') {
              bubble.querySelector('.think')?.remove();
              const v = (gap && full ? '\n' : '') + ev.v;
              gap = false;
              full += v;
              typing.push(v);
            } else {
              // show the agent's tool call, then continue the answer in a fresh bubble
              typing.flush();
              bubble.querySelector('.think')?.remove();
              bubble.classList.remove('ai-typing');
              if (!bubble.textContent) bubble.remove();
              else full += '\n';
              add('ai-tool', `${this.dataset.tool} · ${ev.name}(${JSON.stringify(ev.input)}) → ${JSON.stringify(ev.result)}`);
              bubble = wait();
              typing = typer(bubble, down);
            }
            down();
          }
        }
        if (!full && !answer.blocks) throw new Error('failed');
      } catch (err) {
        if (gen !== turn) return; // a new conversation began meanwhile: this one is gone
        typing.flush(); // stopped or broken: what came is on screen at once
        const stopped = (err as Error).name === 'AbortError';
        if (!stopped || (!full && !answer.blocks)) {
          history.splice(history.indexOf(asked), 1); // the question got no answer — do not resend it as context next time
          if (stopped) {
            // stopped before a word: as if it was never asked, the question back in the field
            bubble.remove();
            mine?.remove();
            if (!field.value) field.value = q;
            grow();
            field.focus();
          } else {
            const why = (err as Error).message;
            bubble.textContent = this.dataset[why] ?? this.dataset.failed!;
            bubble.classList.add('ai-err');
            // a failed answer can be asked for again; a limit or a missing key cannot
            if (why !== 'limit' && why !== 'offline') {
              const again = Object.assign(el('button', 'ai-retry', this.dataset.retry), { type: 'button' });
              again.addEventListener('click', () => {
                bubble.remove();
                mine?.remove();
                ask(q, quiz); // a quiz's answers go again with it
              });
              bubble.append(' ', again);
            }
            // a demo that cannot answer still leaves a way on: the contact page
            if (this.dataset.contact) bubble.append(' ', Object.assign(document.createElement('a'), { className: 'link', href: this.dataset.contact, textContent: this.dataset.contactLabel }));
          }
          bubble.classList.remove('ai-typing');
          save();
          setBusy(false);
          return;
        }
      }
      // an answer, or as much of it as came before it was stopped: its last words, then its blocks
      bubble.querySelector('.think')?.remove();
      await typing.end();
      if (gen !== turn) return;
      held.forEach((b, i) => show(b, answer, i));
      answer.content = full;
      answer.ctx = answer.blocks?.map((b) => b.note).filter(Boolean).join('\n');
      history.push(answer);
      if (!full) bubble.remove(); // an answer of blocks alone
      bubble.classList.remove('ai-typing');
      save();
      setBusy(false);
    };
  }
}
customElements.define('ai-box', AiBox);
