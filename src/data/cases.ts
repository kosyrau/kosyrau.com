// Use cases (/cases/<slug>): typical situations of a kind of business, the solution that works best and the steps
// I take. They are scenarios, not past clients: the pages say so. The only figures are other companies' published
// results ("proof"), each with its source; the texts (value, label, source name) live in src/i18n/*.json under
// "cases.items.<slug>.proof" in the same order as the links here. The systems are named as the vendors spell them.

export const sectors = ['local', 'trade', 'professional', 'operations', 'startups'] as const;
export const problems = ['leads', 'bookings', 'support', 'quotes', 'documents', 'data', 'reports', 'product'] as const;

export type UseCase = {
  slug: string;
  /** its engraved icon in src/assets/art/icons */
  icon: string;
  sector: (typeof sectors)[number];
  problem: (typeof problems)[number];
  /** what it starts with: a ready-made sprint (an id in services.ts packages) or a service */
  start: { pkg: 'lead-agent' | 'documents' | 'weekly-report' } | { svc: 'automation' | 'product' };
  /** typical systems for this kind of business */
  systems: readonly string[];
  /** my own work closest to it, a project in projects.ts with a case page */
  related?: string;
  /** published results of others, checked at the source: company = its own release, study = research, vendor = the tool vendor's case study */
  proof: readonly { url: string; kind: 'company' | 'study' | 'vendor' }[];
};

const klarna = 'https://www.klarna.com/international/press/klarna-ai-assistant-handles-two-thirds-of-customer-service-chats-in-its-first-month/';
const ashurst = 'https://www.cityam.com/?p=2184294';
const chr = 'https://www.chrobinson.com/en-us/about-us/newsroom/press-releases/2024/generative-ai-for-freight-shipment-lifecycle/';
const togal = 'https://www.togal.ai/case-study/coastal-construction-65-percent-faster-with-togal-ai';
const ght = 'https://www.hospitalitynet.org/news/4129514.html';

export const cases: UseCase[] = [
  { slug: 'home-services', icon: 'toolbox', sector: 'local', problem: 'leads', start: { svc: 'automation' }, systems: ['Retell AI', 'Twilio', 'SmartMoving', 'HubSpot', 'Cal.com', 'n8n'], related: 'boosted-movers', proof: [{ url: 'https://www.usehatchapp.com/testimonials/shafer-services', kind: 'vendor' }, { url: 'https://www.workiz.com/blog/hvac/how-einstein-pros-uses-ai/', kind: 'vendor' }] },
  { slug: 'clinics', icon: 'stethoscope', sector: 'local', problem: 'bookings', start: { svc: 'automation' }, systems: ['WhatsApp', 'Telegram', 'Google Calendar', 'Cal.com', 'Twilio', 'n8n', 'Claude'], proof: [{ url: 'https://bmjopen.bmj.com/content/6/10/e012116.full', kind: 'study' }, { url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4569397/', kind: 'study' }] },
  { slug: 'hospitality', icon: 'bell', sector: 'local', problem: 'support', start: { svc: 'automation' }, systems: ['WhatsApp', 'Google Workspace', 'Telegram', 'Claude', 'n8n'], proof: [{ url: ght, kind: 'vendor' }, { url: ght, kind: 'vendor' }] },
  { slug: 'online-stores', icon: 'parcel', sector: 'trade', problem: 'support', start: { svc: 'automation' }, systems: ['Shopify', 'WooCommerce', 'Intercom', 'Google Workspace', 'Claude', 'n8n'], related: 'greeklife', proof: [{ url: klarna, kind: 'company' }, { url: klarna, kind: 'company' }, { url: 'https://www.nber.org/papers/w31161', kind: 'study' }] },
  { slug: 'wholesale', icon: 'crate', sector: 'trade', problem: 'data', start: { pkg: 'documents' }, systems: ['1С', 'QuickBooks', 'Xero', 'Google Workspace', 'OpenAI', 'n8n'], proof: [{ url: 'https://machalliance.org/case-studies/acr-amercareroyal-from-8-minutes-to-60-seconds-with-autonomous-b2b-order-processing', kind: 'vendor' }, { url: 'https://zapier.com/blog/hamburg-manufacturer-processes-orders-with-ai', kind: 'vendor' }] },
  { slug: 'law-firms', icon: 'seal', sector: 'professional', problem: 'documents', start: { svc: 'automation' }, systems: ['Kommo CRM', 'Google Docs', 'DocuSign', 'PandaDoc', 'OpenAI', 'Brevo'], related: 'belcert', proof: [{ url: ashurst, kind: 'company' }, { url: ashurst, kind: 'company' }] },
  { slug: 'accounting', icon: 'abacus', sector: 'professional', problem: 'data', start: { pkg: 'documents' }, systems: ['QuickBooks', 'Xero', '1С', 'Telegram', 'Google Workspace', 'OpenAI'], related: 'accountant-ai', proof: [{ url: 'https://mitsloan.mit.edu/ideas-made-to-matter/how-generative-ai-can-make-accountants-more-productive', kind: 'study' }, { url: 'https://www.cfodive.com/news/ai-cuts-monthly-financial-close-time-75-days-mit-stanford-study-accounting-accountants/757610/', kind: 'study' }] },
  { slug: 'agencies', icon: 'trumpet', sector: 'professional', problem: 'reports', start: { pkg: 'weekly-report' }, systems: ['Google Ads', 'Meta Ads', 'GA4', 'LinkedIn Ads', 'Google Docs', 'Slack', 'n8n', 'OpenAI'], proof: [{ url: 'https://agencyanalytics.com/company/case-study/ben-spray', kind: 'vendor' }, { url: 'https://agencyanalytics.com/company/case-study/christina-cypher', kind: 'vendor' }] },
  { slug: 'real-estate', icon: 'knocker', sector: 'professional', problem: 'leads', start: { pkg: 'lead-agent' }, systems: ['HubSpot', 'Pipedrive', 'Zoho', 'WhatsApp', 'Google Calendar', 'Cal.com', 'n8n', 'Claude'], proof: [{ url: 'https://www.structurely.com/case-study/re-max-plus-case/', kind: 'vendor' }] },
  { slug: 'logistics', icon: 'anchor', sector: 'operations', problem: 'quotes', start: { svc: 'automation' }, systems: ['Google Workspace', 'Telegram', 'WhatsApp', 'n8n', 'OpenAI', 'Claude'], proof: [{ url: chr, kind: 'company' }, { url: chr, kind: 'company' }] },
  { slug: 'construction', icon: 'trowel', sector: 'operations', problem: 'quotes', start: { svc: 'automation' }, systems: ['Google Docs', 'PandaDoc', 'Telegram', 'WhatsApp', 'n8n', 'OpenAI'], related: 'edstone-inc', proof: [{ url: togal, kind: 'vendor' }, { url: togal, kind: 'vendor' }] },
  { slug: 'startups', icon: 'bulb', sector: 'startups', problem: 'product', start: { svc: 'product' }, systems: ['Telegram', 'iOS', 'Android', 'Capacitor', 'Claude', 'OpenAI', 'Coolify'], related: 'master-wang', proof: [{ url: 'https://arxiv.org/abs/2302.06590', kind: 'study' }] },
];

/** the filter "starts with": a ready-made sprint, a custom sprint or a product build */
export const startKind = (c: UseCase) => ('pkg' in c.start ? 'ready' : c.start.svc);
