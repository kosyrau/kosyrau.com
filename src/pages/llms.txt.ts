// llms.txt (llmstxt.org): the site in plain text for AI assistants: who writes here, what is sold and for how much, every article.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { useT, money } from '../i18n';
import { site } from '../data/site';
import { services, plans } from '../data/services';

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
    ...services.map((s) => `- [${t.services.items[s.id].name}](${at(`/services#${s.id}`)}): ${s.from ? 'from ' : ''}${money('en', s.price)}. ${t.services.items[s.id].d}`),
    ...plans.map((p) => `- [${t.plans.items[p.id].name}](${at('/services#plans')}): ${money('en', p.price)} a month.`),
    '',
    '## Contact',
    '',
    `- ${t.contact.facts.join('. ')}.`,
    `- Email: ${site.email}. Telegram: @${site.telegram.chat}. Request form and call booking: ${at('/contact')}`,
    `- ${t.footer.entity}. [${t.footer.terms}](${at('/terms')})`,
    '',
    '## Articles',
    '',
    ...posts.map((p) => `- [${p.data.title}](${at(`/blog/${p.id.split('/')[0]}`)}): ${p.data.description}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
