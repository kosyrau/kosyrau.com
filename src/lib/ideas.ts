// The quiz's offer: Vitali looks at the visitor's business himself and sends five personal ideas by a date the visitor sees.
// Shared by the chat in the browser (the date it shows, the contact it accepts) and the server (the deal's task, the same checks).

/** working days to send the ideas in, counted in Batumi (UTC+4 all year); Saturday and Sunday do not count */
export const IDEAS_DAYS = 2;

/** The day (YYYY-MM-DD in Batumi) the ideas are due: `days` working days after `now`. */
export function dueOf(now: Date, days = IDEAS_DAYS) {
  const d = new Date(+now + 4 * 36e5);
  for (let n = days; n > 0; ) {
    d.setUTCDate(d.getUTCDate() + 1);
    if (d.getUTCDay() % 6) n--;
  }
  return d.toISOString().slice(0, 10);
}

const MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TELEGRAM = /^(?:(?:https?:\/\/)?t\.me\/|@)?([A-Za-z]\w{4,31})$/;
const PHONE = /^\+?[\d\s().-]{7,20}$/;

/** What the visitor typed as their contact → an email, or a messenger (a Telegram @username or a WhatsApp number); null when it is neither. */
export function reachOf(raw: string): { email: string; phone: string } | null {
  const s = raw.trim();
  if (MAIL.test(s)) return { email: s.toLowerCase(), phone: '' };
  const tg = TELEGRAM.exec(s);
  if (tg) return { email: '', phone: `@${tg[1]}` };
  return PHONE.test(s) && s.replace(/\D/g, '').length >= 7 ? { email: '', phone: s.replace(/\s+/g, ' ') } : null;
}
