import { reachOf } from '../lib/ideas';

/** The form's "Email, Telegram or WhatsApp" field, checked as the server checks it; null once the visitor has been told what is wrong. */
export function reachIn(form: HTMLFormElement, bad: string) {
  const field = form.elements.namedItem('contact') as HTMLInputElement;
  const reach = reachOf(field.value);
  if (!reach) {
    field.addEventListener('input', () => field.setCustomValidity(''), { once: true });
    field.setCustomValidity(bad);
    field.reportValidity();
  }
  return reach;
}
