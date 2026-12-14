// What a use case starts with, as the pages show it: the ready-made sprint or the service, its price and term.
import { href, money, priceOf, useT, type Lang } from '../i18n';
import { packages, services } from '../data/services';
import type { UseCase } from '../data/cases';

export const startOf = (lang: Lang, c: UseCase) => {
  const t = useT(lang);
  if ('pkg' in c.start) {
    const id = c.start.pkg;
    const p = packages.find((x) => x.id === id)!;
    const price = p.price ? money(lang, p.price) : '';
    return { kind: t.cases.starts.ready, name: t.packages.items[id].name, price, term: `${p.days} ${t.packages.days}`, label: [t.cases.starts.ready, price].filter(Boolean).join(' · '), url: href(lang, '/services') + `#sprint-${id}`, d: t.packages.items[id].test };
  }
  const s = services.find((x) => x.id === (c.start as { svc: 'automation' | 'product' }).svc)!;
  const it = t.services.items[s.id];
  return { kind: t.cases.starts[s.id as 'automation' | 'product'], name: it.name, price: priceOf(lang, s), term: it.duration, label: `${it.name} · ${priceOf(lang, s)}`, url: href(lang, '/services') + `#${s.id}`, d: it.d };
};
