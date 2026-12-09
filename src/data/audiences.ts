// Pages by the kind of business (/for/<slug>). Texts live in src/i18n/*.json under "for".
// Each page stands on one case with measured results: its systems are the ones "worked with" (the case's stack
// in projects.ts); the rest of the list below is what can be connected, named as the vendors spell it.
// Source: the owner's own list. A system moves to a case's stack only when a confirmed case used it.

export const systems = {
  crm: ['HubSpot', 'Pipedrive', 'amoCRM', 'Bitrix24', 'Kommo CRM', 'Salesforce', 'Zoho', 'Monday', 'Insightly', 'SmartMoving', 'Supermove', 'MoveitPro'],
  accounting: ['1С', 'QuickBooks', 'Xero'],
  shops: ['Shopify', 'WooCommerce'],
  telephony: ['Twilio', 'RingCentral', 'Vonage', 'Asterisk', 'FreePBX', '3CX', 'Aircall', 'Intercom', 'Bird'],
  voice: ['Retell AI', 'ElevenLabs'],
  email: ['Brevo', 'Google Workspace', 'Mailchimp', 'UniSender', 'SendPulse', 'MailerLite', 'Mailgun', 'Mailjet', 'Vbout'],
  calendars: ['Cal.com', 'Google Calendar', 'Calendly'],
  ads: ['Google Ads', 'Meta Ads', 'GA4', 'TikTok Ads', 'LinkedIn Ads', 'Reddit Ads', 'Pinterest Ads', 'Amazon Ads', 'X Ads'],
  documents: ['Google Docs', 'DocuSign', 'PandaDoc'],
  messengers: ['Telegram', 'WhatsApp', 'Viber', 'Signal', 'Facebook Messenger', 'Slack', 'Discord'],
  ai: ['Claude', 'OpenAI', 'Gemini'],
  automation: ['n8n', 'Make', 'Zapier'],
  hosting: ['Coolify', 'Hetzner', 'Vercel', 'DigitalOcean', 'AWS', 'Azure', 'Google Cloud', 'OVH', 'Linode', 'Cloudflare'],
} as const;
type Category = keyof typeof systems;

export type Audience = {
  slug: 'service-business' | 'back-office' | 'founders';
  /** the project in projects.ts whose results and systems the page shows */
  /** its engraved icon in src/assets/art/icons: on the home page card and the page's head */
  icon: string;
  case: string;
  /** the service a visitor of this page starts with */
  start: 'audit' | 'product';
  /** ready-made sprints that fit (ids in services.ts) */
  packages: readonly string[];
  /** which parts of the list above matter to this kind of business */
  connect: readonly Category[];
  /** the Lab demos that show this kind of work (keys of lab.tools in the dictionaries) */
  demos: readonly ('audit' | 'agent' | 'doc' | 'mail')[];
};

export const audiences: Audience[] = [
  { slug: 'service-business', icon: 'telephone', case: 'boosted-movers', start: 'audit', packages: ['lead-agent', 'weekly-report'], connect: ['crm', 'telephony', 'voice', 'calendars', 'messengers', 'automation', 'ai'], demos: ['agent', 'mail'] },
  { slug: 'back-office', icon: 'typewriter', case: 'belcert', start: 'audit', packages: ['documents', 'weekly-report'], connect: ['crm', 'accounting', 'documents', 'email', 'telephony', 'automation', 'ai'], demos: ['doc', 'mail'] },
  { slug: 'founders', icon: 'locomotive', case: 'master-wang', start: 'product', packages: [], connect: ['ai', 'messengers', 'shops', 'ads', 'hosting'], demos: [] },
];
