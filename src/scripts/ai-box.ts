// Client side of <ai-box>: sends the conversation to /api/chat and renders the NDJSON stream.
type Msg = { role: 'user' | 'assistant'; content: string };
type Ev = { t: 'text'; v: string } | { t: 'tool'; name: string; input: unknown; result: unknown } | { t: 'error' };

class AiBox extends HTMLElement {
  connectedCallback() {
    const log = this.querySelector<HTMLElement>('.ai-log')!;
    const form = this.querySelector('form')!;
    const field = form.elements.namedItem('q') as HTMLInputElement | HTMLTextAreaElement;
    const submit = form.querySelector<HTMLButtonElement>('[type=submit]')!;
    const { mode, lang } = this.dataset;
    const chat = 'chat' in this.dataset;
    const key = `ai:${mode}`;
    let history: Msg[] = [];
    try {
      if (chat) history = JSON.parse(sessionStorage.getItem(key) ?? '[]');
    } catch {}

    const add = (cls: string, text = '') => {
      const p = document.createElement('p');
      p.className = `ai-msg ${cls}`;
      p.textContent = text;
      log.append(p);
      log.scrollTop = log.scrollHeight;
      return p;
    };
    history.forEach((m) => add(m.role === 'user' ? 'ai-user' : 'ai-bot', m.content));
    // an answer bubble that shows the "thinking" matrix until its first word
    const think = this.querySelector('template')!;
    const wait = () => {
      const p = add('ai-bot ai-typing');
      p.append(think.content.cloneNode(true));
      return p;
    };

    // what the Lab adds around the box: example chips put a ready prompt into the field, a button copies the answer
    this.addEventListener('click', (e) => {
      const el = (e.target as Element).closest<HTMLElement>('[data-fill], [data-copy]');
      if (!el) return;
      if (el.dataset.fill !== undefined) {
        field.value = el.dataset.fill;
        field.focus();
        return;
      }
      // shortcut: no fallback where the Clipboard API is missing (plain http), the button then does nothing; add one if the site is ever served without TLS
      navigator.clipboard?.writeText(log.innerText).then(() => {
        el.dataset.label ??= el.textContent!;
        el.textContent = el.dataset.done!;
        setTimeout(() => (el.textContent = el.dataset.label!), 1600);
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const q = field.value.trim();
      if (!q || submit.disabled) return;
      submit.disabled = true;
      if (chat) {
        add('ai-user', q);
        field.value = '';
      } else {
        log.replaceChildren();
        history = [];
      }
      history.push({ role: 'user', content: q });

      let bubble = wait();
      let full = '';
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ mode, lang, messages: history }),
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
            bubble.querySelector('.think')?.remove();
            if (ev.t === 'text') {
              full += ev.v;
              bubble.textContent += ev.v;
            } else {
              // show the agent's tool call, then continue the answer in a fresh bubble
              bubble.classList.remove('ai-typing');
              if (!bubble.textContent) bubble.remove();
              else full += '\n';
              add('ai-tool', `${this.dataset.tool} · ${ev.name}(${JSON.stringify(ev.input)}) → ${JSON.stringify(ev.result)}`);
              bubble = wait();
            }
            log.scrollTop = log.scrollHeight;
          }
        }
        if (!full) throw new Error('failed');
        history.push({ role: 'assistant', content: full });
      } catch (err) {
        history.pop(); // the question got no answer — do not resend it as context next time
        bubble.textContent = this.dataset[(err as Error).message] ?? this.dataset.failed!;
        bubble.classList.add('ai-err');
        // a demo that cannot answer still leaves a way on: the contact page
        if (this.dataset.contact) bubble.append(' ', Object.assign(document.createElement('a'), { className: 'link', href: this.dataset.contact, textContent: this.dataset.contactLabel }));
      }
      bubble.classList.remove('ai-typing');
      if (chat) sessionStorage.setItem(key, JSON.stringify(history.slice(-12)));
      submit.disabled = false;
    });
  }
}
customElements.define('ai-box', AiBox);
