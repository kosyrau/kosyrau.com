// Client side of <ai-box>: sends the conversation to /api/chat and renders the NDJSON stream.
// The site's consultant also gets blocks to show under its answer: cards, a request form, a slider, questions to press.
import type { Block } from '../lib/chat';

/** `ctx` stands for the blocks shown with an answer when the conversation goes back to the model */
type Msg = { role: 'user' | 'assistant'; content: string; ctx?: string; blocks?: Block[] };
type Ev = { t: 'text'; v: string } | { t: 'tool'; name: string; input: unknown; result: unknown } | { t: 'chat'; id: string } | { t: 'block'; v: Block } | { t: 'error' };

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, className: string, textContent = '') => Object.assign(document.createElement(tag), { className, textContent });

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

    const down = () => (log.scrollTop = log.scrollHeight);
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

    // ── the workspace beside the chat (the Command Center): cards and request forms open there, a tab each ──
    const desk = this.dataset.desk ? document.getElementById(this.dataset.desk) : null;
    const tabs = desk?.querySelector<HTMLElement>('[role=tablist]');
    const names: Record<string, string> = desk ? JSON.parse(desk.dataset.tabs!) : {};
    const view = (v: 'talk' | 'desk') => desk!.dispatchEvent(new CustomEvent('cc-view', { detail: v, bubbles: true }));
    let tabNo = 0;
    let first = true; // an answer that opens several tabs shows its first one
    const pick = (tab: HTMLElement, focus = false) => {
      tabs!.querySelectorAll<HTMLElement>('[role=tab]').forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')!)!.hidden = !on;
      });
      if (focus) tab.focus();
    };
    /** Puts a block into a new tab of the workspace and leaves a line in the chat that leads to it. */
    const open = (node: HTMLElement, label: string) => {
      const id = `cc-tab-${++tabNo}`;
      const tab = Object.assign(el('button', '', label), { type: 'button', id });
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', `${id}-panel`);
      const panel = el('div', 'cc-panel');
      Object.assign(panel, { id: `${id}-panel`, tabIndex: 0 });
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', id);
      panel.append(node);
      tabs!.append(tab);
      desk!.append(panel);
      // six tabs at most: the oldest goes
      const all = tabs!.querySelectorAll<HTMLElement>('[role=tab]');
      if (all.length > 6) close(all[0]);
      tabs!.hidden = false;
      desk!.querySelector<HTMLElement>('.cc-empty')!.hidden = true;
      pick(first ? tab : (tabs!.querySelector<HTMLElement>('[aria-selected=true]') ?? tab));
      first = false;
      const line = Object.assign(el('button', 'ai-opened', `${desk!.dataset.opened}: ${label}`), { type: 'button' });
      line.dataset.tab = id;
      line.addEventListener('click', () => {
        pick(tab);
        view('desk');
      });
      log.append(line);
      desk!.dispatchEvent(new CustomEvent('desk-new', { bubbles: true }));
      return tab;
    };
    const close = (tab: HTMLElement) => {
      const next = (tab.previousElementSibling ?? tab.nextElementSibling) as HTMLElement | null;
      document.getElementById(tab.getAttribute('aria-controls')!)?.remove();
      log.querySelector(`[data-tab=${tab.id}]`)?.setAttribute('disabled', ''); // its line in the chat leads nowhere now
      tab.remove();
      if (next) pick(next);
      else {
        tabs!.hidden = true;
        desk!.querySelector<HTMLElement>('.cc-empty')!.hidden = false;
      }
    };
    if (tabs) {
      // the tabs pattern of ARIA: arrows, Home and End move between tabs
      tabs.addEventListener('click', (e) => {
        const t = (e.target as Element).closest<HTMLElement>('[role=tab]');
        if (t) pick(t);
      });
      tabs.addEventListener('keydown', (e) => {
        const all = [...tabs.querySelectorAll<HTMLElement>('[role=tab]')];
        const i = all.indexOf(document.activeElement as HTMLElement);
        const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: all.length - 1 }[e.key];
        if (i < 0 || to === undefined) return;
        e.preventDefault();
        pick(all[(to + all.length) % all.length], true);
      });
      // the workspace's own starting points ask the assistant; on a phone the chat comes back to show the answer
      desk!.addEventListener('click', (e) => {
        const hit = (e.target as Element).closest<HTMLElement>('[data-ask]');
        if (!hit) return;
        view('talk');
        field.focus(); // the pressed button goes with the empty workspace
        ask(hit.dataset.ask || hit.textContent!);
      });
    }

    /** A block of an answer, under its text. `of` is the answer it belongs to: a form that was sent leaves it. */
    const show = (b: Block, of: Msg) => {
      let node: HTMLElement;
      if (b.type === 'cards') {
        node = el('div', 'ai-cards');
        node.setAttribute('role', 'list');
        for (const c of b.items) {
          const card = el('div', 'ai-card');
          card.setAttribute('role', 'listitem');
          card.append(el('strong', '', c.title), el('span', 'ai-price', c.price), el('p', '', c.text), Object.assign(el('a', 'btn btn-ghost btn-s', c.cta), { href: c.href }));
          node.append(card);
        }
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
      } else {
        const lead = (node = copyOf('form')) as HTMLFormElement;
        const status = lead.querySelector<HTMLElement>('.status')!;
        const button = lead.querySelector<HTMLButtonElement>('[type=submit]')!;
        (lead.elements.namedItem('message') as HTMLTextAreaElement).value = b.need;
        (lead.elements.namedItem('service') as HTMLInputElement).value = b.service;
        lead.addEventListener('submit', async (e) => {
          e.preventDefault();
          button.disabled = true;
          status.dataset.state = '';
          status.textContent = button.dataset.sending!;
          let ok = false;
          try {
            // "new": the dialog has no deal (the CRM did not save it), the request still says it came from the chat
            const body = { ...Object.fromEntries(new FormData(lead)), lang, chat: deal ?? 'new' };
            ok = (await fetch('/api/lead', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })).ok;
          } catch {}
          if (!ok) {
            status.dataset.state = 'err';
            status.textContent = status.dataset.failed!;
            button.disabled = false;
            return;
          }
          // sent: the form gives way to a line of the dialog, which the consultant reads too
          of.blocks = of.blocks?.filter((x) => x !== b);
          const tab = lead.dataset.tab && document.getElementById(lead.dataset.tab);
          if (tab) {
            close(tab);
            view('talk'); // a phone shows the chat, where the confirmation goes
          } else lead.remove();
          history.push({ role: 'assistant', content: lead.dataset.sent! });
          add('ai-bot', lead.dataset.sent!);
          field.focus(); // the pressed button went with the form
          save();
        });
      }
      if (desk && (b.type === 'cards' || b.type === 'form')) {
        // cards kept from before tabs had a kind are named by their first card
        const tab = open(node, names[b.type === 'cards' ? b.kind : 'form'] ?? (b.type === 'cards' ? b.items[0]?.title : '') ?? '');
        node.dataset.tab = tab.id;
      } else log.append(node);
      down();
    };

    history.forEach((m) => {
      first = true;
      if (m.content) add(m.role === 'user' ? 'ai-user' : 'ai-bot', m.content);
      m.blocks?.forEach((b) => show(b, m));
    });
    if (history.length) log.querySelector('[data-starters]')?.remove();

    // example chips put a ready prompt into the field (the Lab) or ask it at once (the consultant); a button copies the answer
    this.addEventListener('click', (e) => {
      const hit = (e.target as Element).closest<HTMLElement>('[data-ask], [data-fill], [data-copy]');
      if (!hit) return;
      if (hit.dataset.ask !== undefined) return void ask(hit.textContent!);
      if (hit.dataset.fill !== undefined) {
        field.value = hit.dataset.fill;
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

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (submit.disabled) return;
      const q = field.value;
      if (chat) field.value = '';
      ask(q);
    });

    const ask = async (text: string) => {
      const q = text.trim();
      if (!q || submit.disabled) return;
      submit.disabled = true;
      let mine: HTMLElement | undefined;
      if (chat) {
        // what was offered with the last answer is no longer on offer: the questions to press, a slider left alone
        const held = log.contains(document.activeElement);
        log.querySelectorAll('.ai-chips, .ai-slider').forEach((n) => n.remove());
        history.forEach((m) => m.blocks && (m.blocks = m.blocks.filter((b) => b.type === 'cards' || b.type === 'form')));
        if (held && !log.contains(document.activeElement)) log.focus({ preventScroll: true }); // the pressed button is gone: the keyboard stays in the chat
        mine = add('ai-user', q);
      } else {
        log.replaceChildren();
        history = [];
      }
      first = true;
      const asked: Msg = { role: 'user', content: q };
      history.push(asked);

      let bubble = wait();
      let full = '';
      let gap = false; // a block came since the last word: the next words start a new line
      const answer: Msg = { role: 'assistant', content: '' };
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ mode, lang, chat: deal, page: location.pathname, messages: history.map((m) => ({ role: m.role, content: [m.content, m.ctx].filter(Boolean).join('\n') })) }),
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
              // blocks stand under the answer's text, whichever comes first
              (answer.blocks ??= []).push(ev.v);
              show(ev.v, answer);
              gap = true;
            } else if (ev.t === 'text') {
              bubble.querySelector('.think')?.remove();
              const v = (gap && full ? '\n' : '') + ev.v;
              gap = false;
              full += v;
              bubble.textContent += v;
            } else {
              // show the agent's tool call, then continue the answer in a fresh bubble
              bubble.querySelector('.think')?.remove();
              bubble.classList.remove('ai-typing');
              if (!bubble.textContent) bubble.remove();
              else full += '\n';
              add('ai-tool', `${this.dataset.tool} · ${ev.name}(${JSON.stringify(ev.input)}) → ${JSON.stringify(ev.result)}`);
              bubble = wait();
            }
            down();
          }
        }
        if (!full && !answer.blocks) throw new Error('failed');
        answer.content = full;
        answer.ctx = answer.blocks?.map((b) => b.note).filter(Boolean).join('\n');
        history.push(answer);
        if (!full) bubble.remove(); // an answer of blocks alone
      } catch (err) {
        history.splice(history.indexOf(asked), 1); // the question got no answer — do not resend it as context next time
        bubble.textContent = this.dataset[(err as Error).message] ?? this.dataset.failed!;
        bubble.classList.add('ai-err');
        // a demo that cannot answer still leaves a way on: the contact page
        if (this.dataset.contact) bubble.append(' ', Object.assign(document.createElement('a'), { className: 'link', href: this.dataset.contact, textContent: this.dataset.contactLabel }));
      }
      bubble.classList.remove('ai-typing');
      // a long answer is read from its start: the question goes to the top of the window (the browser stops at the end of a short one)
      if (mine) log.scrollTop += mine.getBoundingClientRect().top - log.getBoundingClientRect().top;
      save();
      submit.disabled = false;
    };
  }
}
customElements.define('ai-box', AiBox);
