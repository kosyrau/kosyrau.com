// Use cases (/cases/<slug>): typical situations of a kind of business, the solution that works best and the steps
// I take. They are scenarios, not past clients: the pages say so, and carry no results. Texts live in
// src/i18n/*.json under "cases.items"; the systems are named as the vendors spell them and are not translated.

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
};

export const cases: UseCase[] = [
  { slug: 'home-services', icon: 'toolbox', sector: 'local', problem: 'leads', start: { svc: 'automation' }, systems: ['Retell AI', 'Twilio', 'SmartMoving', 'HubSpot', 'Cal.com', 'n8n'], related: 'boosted-movers' },
  { slug: 'clinics', icon: 'stethoscope', sector: 'local', problem: 'bookings', start: { svc: 'automation' }, systems: ['WhatsApp', 'Telegram', 'Google Calendar', 'Cal.com', 'Twilio', 'n8n', 'Claude'] },
  { slug: 'hospitality', icon: 'bell', sector: 'local', problem: 'support', start: { svc: 'automation' }, systems: ['WhatsApp', 'Google Workspace', 'Telegram', 'Claude', 'n8n'] },
  { slug: 'online-stores', icon: 'parcel', sector: 'trade', problem: 'support', start: { svc: 'automation' }, systems: ['Shopify', 'WooCommerce', 'Intercom', 'Google Workspace', 'Claude', 'n8n'], related: 'greeklife' },
  { slug: 'wholesale', icon: 'crate', sector: 'trade', problem: 'data', start: { pkg: 'documents' }, systems: ['1С', 'QuickBooks', 'Xero', 'Google Workspace', 'OpenAI', 'n8n'] },
  { slug: 'law-firms', icon: 'seal', sector: 'professional', problem: 'documents', start: { svc: 'automation' }, systems: ['Kommo CRM', 'Google Docs', 'DocuSign', 'PandaDoc', 'OpenAI', 'Brevo'], related: 'belcert' },
  { slug: 'accounting', icon: 'abacus', sector: 'professional', problem: 'data', start: { pkg: 'documents' }, systems: ['QuickBooks', 'Xero', '1С', 'Telegram', 'Google Workspace', 'OpenAI'], related: 'accountant-ai' },
  { slug: 'agencies', icon: 'trumpet', sector: 'professional', problem: 'reports', start: { pkg: 'weekly-report' }, systems: ['Google Ads', 'Meta Ads', 'GA4', 'LinkedIn Ads', 'Google Docs', 'Slack', 'n8n', 'OpenAI'] },
  { slug: 'real-estate', icon: 'knocker', sector: 'professional', problem: 'leads', start: { pkg: 'lead-agent' }, systems: ['HubSpot', 'Pipedrive', 'Zoho', 'WhatsApp', 'Google Calendar', 'Cal.com', 'n8n', 'Claude'] },
  { slug: 'logistics', icon: 'anchor', sector: 'operations', problem: 'quotes', start: { svc: 'automation' }, systems: ['Google Workspace', 'Telegram', 'WhatsApp', 'n8n', 'OpenAI', 'Claude'] },
  { slug: 'construction', icon: 'trowel', sector: 'operations', problem: 'quotes', start: { svc: 'automation' }, systems: ['Google Docs', 'PandaDoc', 'Telegram', 'WhatsApp', 'n8n', 'OpenAI'], related: 'edstone-inc' },
  { slug: 'startups', icon: 'bulb', sector: 'startups', problem: 'product', start: { svc: 'product' }, systems: ['Telegram', 'iOS', 'Android', 'Capacitor', 'Claude', 'OpenAI', 'Coolify'], related: 'master-wang' },
];

/** the filter "starts with": a ready-made sprint, a custom sprint or a product build */
export const startKind = (c: UseCase) => ('pkg' in c.start ? 'ready' : c.start.svc);
