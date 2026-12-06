import en from './en.json';
import es from './es.json';
import de from './de.json';
import fr from './fr.json';
import ru from './ru.json';

export const locales = ['en', 'es', 'de', 'fr', 'ru'] as const;
export type Lang = (typeof locales)[number];
export type Dict = typeof en;

export const langNames: Record<Lang, string> = {
  en: 'English',
  es: 'Español',
  de: 'Deutsch',
  fr: 'Français',
  ru: 'Русский',
};

const dicts = { en, es, de, fr, ru } as Record<Lang, Dict>;

export const isLang = (v: unknown): v is Lang => locales.includes(v as Lang);
export const langFrom = (param?: string): Lang => (isLang(param) ? param : 'en');
export const useT = (lang: Lang): Dict => dicts[lang];

/** Localised URL: English lives at the root, other languages under /es, /de, /fr, /ru. */
export const href = (lang: Lang, path = '/') => {
  const clean = path === '/' ? '' : path;
  return lang === 'en' ? clean || '/' : `/${lang}${clean}`;
};

/** getStaticPaths() entries for a page under src/pages/[...lang]/ */
export const langPaths = () => locales.map((l) => ({ params: { lang: l === 'en' ? undefined : l } }));

export const money = (lang: Lang, usd: number) =>
  new Intl.NumberFormat(lang, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(usd);
