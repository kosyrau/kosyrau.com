// Public portfolio registry. Facts only — texts live in src/i18n/*.json under "projects".
// Source: vitali_kosyrau_portfolio.md (sections 1–3). Internal appendix (5–9) is not published.

export type Pillar = 'build' | 'automate' | 'grow';
export type Project = {
  slug: string;
  name: string;
  url?: string;
  links?: { label: string; url: string }[];
  tags: string;
  pillar: Pillar;
  /** own product · joint product · client project · project I worked on (ownership not claimed) */
  kind: 'own' | 'joint' | 'client' | 'worked';
  status?: 'live' | 'development' | 'built' | 'prototype';
  featured?: boolean;
  /** has a translated description + scope in the dictionaries → gets its own case page */
  detailed?: boolean;
  /** systems and tools of the project, named on its case page */
  stack?: string[];
  /** no public screenshot: an engraved object stands on its card instead (src/assets/art/icons) */
  icon?: string;
  /** a client who agreed to talk to future clients: name, role, company */
  reference?: string;
};

export const projects: Project[] = [
  // Projects with a page of their own, in the order the lists show them: measured results first, then work that can be seen, then the rest
  { slug: 'boosted-movers', name: 'Boosted Movers', url: 'https://boostedmovers.com/', tags: 'Moving industry · Voice AI agents · CRM integration', pillar: 'automate', kind: 'client', featured: true, detailed: true, stack: ['Retell AI', 'ElevenLabs', 'SmartMoving', 'Supermove', 'MoveitPro', 'n8n', 'OpenAI'], links: [{ label: 'Instagram', url: 'https://www.instagram.com/boostedmovers/' }], reference: 'Dmitry Krotov, CEO, Boosted Movers' },
  { slug: 'belcert', name: 'Belcert BY', url: 'https://belcert.by/', tags: 'B2B · AI · Compliance', pillar: 'automate', kind: 'own', status: 'live', featured: true, detailed: true, stack: ['Kommo CRM', 'OpenAI', 'Asterisk', 'Brevo'] },
  {
    slug: 'master-wang', name: 'Master Wang', url: 'https://masterwang.by/', tags: 'EdTech · Mobile apps', pillar: 'build', kind: 'joint', status: 'live', featured: true, detailed: true,
    stack: ['Telegram Bot', 'Telegram Mini App', 'iOS', 'Android', 'Capacitor'],
    links: [
      { label: 'masterwang.app', url: 'https://masterwang.app/' },
      { label: 'App Store', url: 'https://apps.apple.com/app/id6832190602' },
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=app.masterwang' },
      { label: 'Product Hunt', url: 'https://www.producthunt.com/posts/master-wang' },
    ],
  },
  { slug: 'edstone-design-studio', name: 'EdStone Design Studio', url: 'https://edstone.netlify.app/', tags: 'Generative AI · Lead generation', pillar: 'automate', kind: 'client', featured: true, detailed: true },
  { slug: 'typeasme', name: 'typeAsMe', url: 'https://typeasme.com/', tags: 'macOS · AI autocomplete · Native app', pillar: 'build', kind: 'own', status: 'live', featured: true, detailed: true },
  { slug: 'vernu', name: 'Vernu', url: 'https://vernu.by/', tags: 'B2B SaaS · Document automation', pillar: 'automate', kind: 'own', status: 'development', featured: true, detailed: true },
  { slug: 'reviewbooster', name: 'ReviewBooster AI', url: 'https://reviewbooster.ai/', tags: 'AI SaaS · Reputation management', pillar: 'automate', kind: 'worked', featured: true, detailed: true },
  { slug: 'dotwatt', name: 'Dotwatt', url: 'https://dotwatt.app/', tags: 'macOS · Native app', pillar: 'build', kind: 'own', status: 'built', featured: true, detailed: true },
  { slug: 'grumpy-dad-co', name: 'Grumpy Dad Co.', url: 'https://grumpydadco.com/', tags: 'WooCommerce · E-commerce', pillar: 'grow', kind: 'client', detailed: true },
  { slug: 'completesoft', name: 'CompleteSoft', url: 'https://completesoft.net/', tags: 'Web development · DevOps', pillar: 'build', kind: 'client', detailed: true },
  { slug: 'newdesk', name: 'NewDesk', url: 'https://newdesk.app/', tags: 'macOS · Productivity', pillar: 'build', kind: 'own', status: 'development', detailed: true },
  { slug: 'dependable-movers', name: 'Dependable Movers', tags: 'Moving services · Marketing automation', pillar: 'automate', kind: 'client', detailed: true, icon: 'crate' },
  { slug: 'edstone-inc', name: 'EdStone Inc.', url: 'https://edstoneinc.com/', tags: 'Construction · Home improvement', pillar: 'grow', kind: 'client', detailed: true, icon: 'trowel' },
  { slug: 'accountant-ai', name: 'Accountant AI', tags: 'AI SaaS · FinTech', pillar: 'automate', kind: 'own', status: 'development', featured: true, detailed: true, icon: 'abacus' },
  { slug: 'kadroved', name: 'КадроВед AI', url: 'https://kadroved.by/', tags: 'AI SaaS · HR Tech · Legal Tech', pillar: 'automate', kind: 'own', status: 'built', detailed: true, icon: 'scroll' },
  { slug: 'shopik', name: 'Shopik', url: 'https://shopik.by/', tags: 'E-commerce directory · Web app', pillar: 'build', kind: 'own', status: 'built', detailed: true, icon: 'magnifier' },
  { slug: 'greeklife', name: 'GreekLife.Store', url: 'https://greeklife.store/', tags: 'Shopify · E-commerce', pillar: 'grow', kind: 'client', detailed: true, icon: 'parcel' },
  { slug: 'mural-artist', name: 'Jenny Rozalsky Custom Murals', url: 'https://jennyrozalsky.com/', tags: 'Creative services · Local business', pillar: 'grow', kind: 'client', detailed: true, icon: 'townhouse' },
  { slug: 'submitpilot', name: 'SubmitPilot', tags: 'AI SaaS · Marketing automation', pillar: 'grow', kind: 'own', status: 'built', detailed: true, icon: 'trumpet' },
  { slug: 'berezka', name: 'Berezka', tags: 'E-commerce · Cross-border shopping', pillar: 'build', kind: 'own', status: 'prototype', detailed: true, icon: 'ship' },
  { slug: 'apis-cor', name: 'Apis Cor', url: 'https://apis-cor.com/', tags: 'Construction tech · 3D printing', pillar: 'build', kind: 'client', featured: true },

  // Website projects (scope not specified in the registry → generic label, no case page)
  { slug: '51-state-insurance', name: '51 State Insurance', url: 'https://51stateinsurance.com/', tags: 'Insurance', pillar: 'build', kind: 'client' },
  { slug: 'coffeeroom', name: 'CoffeeRoom', url: 'https://coffeeroom.by/', tags: 'Coffee · E-commerce', pillar: 'build', kind: 'client' },
  { slug: 'autorent', name: 'AutoRent', url: 'https://autorent.by/', tags: 'Automotive · Car rental', pillar: 'build', kind: 'client' },
  { slug: 'ntd-marine', name: 'NTD Marine Group', url: 'https://ntdmarinegroup.com/', tags: 'Marine industry · B2B', pillar: 'build', kind: 'client' },
  { slug: 'dolphin-family-tours', name: 'Dolphin Family Tours', url: 'https://dolphinfamilytours.com/', tags: 'Travel · Tourism', pillar: 'build', kind: 'client' },
  { slug: 'redhat-studio', name: 'RedHat Studio', url: 'https://redhat.studio/', tags: 'Photography · Creative services', pillar: 'build', kind: 'client' },
  { slug: 'grumpy-dad-travel-tales', name: 'Grumpy Dad Travel Tales', url: 'https://grumpydadtraveltales.com/', tags: 'Travel · Content publishing', pillar: 'build', kind: 'client' },
  { slug: 'safety-system-group', name: 'Safety System Group', url: 'https://safetysystemgroup.com/', tags: 'B2B · Safety systems', pillar: 'build', kind: 'client' },
  { slug: 'american-combat-gym', name: 'American Combat Gym', url: 'https://americancombatgym.com/', tags: 'Sports · Fitness · Martial arts', pillar: 'build', kind: 'client' },
  { slug: 'rahimis-lab', name: 'Rahimi’s Lab', url: 'https://rahimislab.ca/', tags: 'Website · Canada', pillar: 'build', kind: 'client' },
  { slug: 'tandi-development', name: 'Tandi Development', url: 'https://tandidevelopment.com/', tags: 'Corporate website', pillar: 'build', kind: 'client' },
  { slug: 'wizard-of-oz-florida', name: 'Wizard of Oz Florida', url: 'https://wizardofozflorida.com/', tags: 'Website · Florida', pillar: 'build', kind: 'client' },
  { slug: 'krotov-studio', name: 'Krotov Studio', url: 'https://krotovstudio.com/', tags: 'Digital agency · Website', pillar: 'build', kind: 'client' },
];

export const featured = projects.filter((p) => p.featured);
export const ownProducts = projects.filter((p) => p.kind === 'own' || p.kind === 'joint');

// Real screenshots, captured from the live sites (src/assets/shots/<slug>.jpg), shown as the site's print:
//   node scripts/art.mjs src/assets/shots/<slug>.jpg src/assets/shots/print/<slug>.webp --screen --width 1440 --period 5 --opaque
// A project without a print simply shows no picture.
const shots = import.meta.glob<{ default: ImageMetadata }>('../assets/shots/print/*.webp', { eager: true });
export const shot = (slug: string) => shots[`../assets/shots/print/${slug}.webp`]?.default;
// the photo itself, developed out of the print when the screenshot is pointed at (src/scripts/develop.ts)
const photos = import.meta.glob<{ default: ImageMetadata }>('../assets/shots/*.jpg', { eager: true });
export const photo = (slug: string) => photos[`../assets/shots/${slug}.jpg`]?.default;
