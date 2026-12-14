// llms.txt (llmstxt.org): the site in plain text for AI assistants: who writes here, what is sold and for how much, every article.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { useT, money, priceOf } from '../i18n';
import { site } from '../data/site';
import { services, plans, packages } from '../data/services';
import { audiences } from '../data/audiences';
import { cases } from '../data/cases';

export const GET: APIRoute = async ({ site: origin }) => {
  const t = useT('en');
  const at = (path: string) => new URL(path, origin).href;
  const posts = (await getCollection('blog', (e) => e.id.endsWith('/en'))).sort((a, b) => +b.data.date - +a.data.date);
  const lines = [
    `# ${site.name}`,
    '',
    `> ${t.meta.role}. ${t.meta.description}`,
    '',
    'The site is written in English, with Spanish (/es), German (/de), French (/fr) and Russian (/ru) versions of every page. Prices are in US dollars.',
    '',
    '## Pages',
    '',
    `- [${t.nav.services}](${at('/services')}): ${t.services.sub}`,
    `- [${t.nav.work}](${at('/work')}): ${t.work.sub}`,
    `- [${t.nav.products}](${at('/products')}): ${t.products.sub}`,
    `- [${t.nav.lab}](${at('/lab')}): ${t.lab.sub}`,
    `- [${t.nav.about}](${at('/about')}): ${t.about.lead}`,
    `- [${t.nav.contact}](${at('/contact')}): ${t.contact.sub}`,
    '',
    '## Services and prices',
    '',
    ...services.map((s) => `- [${t.services.items[s.id].name}](${at(`/services#${s.id}`)}): ${priceOf('en', s)}. ${t.services.items[s.id].d}`),
    ...plans.map((p) => `- [${t.plans.items[p.id].name}](${at('/services#plans')}): ${money('en', p.price)} a month.`),
    '',
    `## ${t.packages.title}`,
    '',
    ...packages.map((x) => `- [${t.packages.items[x.id].name}](${at(`/services#sprint-${x.id}`)}): ${x.days} ${t.packages.days}${x.price ? `, ${money('en', x.price)}` : ''}. ${t.packages.test}: ${t.packages.items[x.id].test}`),
    '',
    `## ${t.for.title}`,
    '',
    ...audiences.map((a) => `- [${t.for.items[a.slug].name}](${at(`/for/${a.slug}`)}): ${t.for.items[a.slug].sub}`),
    `- [${t.tech.name}](${at('/for/technical-teams')}): ${t.tech.sub}`,
    '',
    `## ${t.cases.nav}`,
    '',
    `${t.cases.sub.replace('{n}', String(cases.length))} ${t.cases.honest}`,
    '',
    ...cases.flatMap((c) => {
      const x = t.cases.items[c.slug as keyof typeof t.cases.items];
      // others' published results, each with its source, so an answer can cite them
      return [`- [${x.name}: ${x.h1}](${at(`/cases/${c.slug}`)}): ${x.sub}`, ...x.proof.map((p, i) => `  - ${p.v} ${p.l} ([${p.src}](${c.proof[i].url}))`)];
    }),
    '',
    '## Contact',
    '',
    `- ${t.contact.facts.join('. ')}.`,
    `- Email: ${site.email}. Telegram: @${site.telegram.chat}. Request form and call booking: ${at('/contact')}`,
    `- ${t.footer.entity}. [${t.footer.terms}](${at('/terms')}) · [${t.footer.data}](${at('/data')})`,
    '',
    '## Articles',
    '',
    ...posts.map((p) => `- [${p.data.title}](${at(`/blog/${p.id.split('/')[0]}`)}): ${p.data.description}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
