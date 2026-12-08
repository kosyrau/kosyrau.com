// @ts-check
import { defineConfig, envField, fontProviders } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';

const secret = () => envField.string({ context: 'server', access: 'secret', optional: true });

export default defineConfig({
  site: 'https://kosyrau.com',
  // Pages are prerendered to static HTML; only /api/*, /checkout, /pay and /crm run on the server.
  // The CRM keeps its data in a SQLite file, so the site needs a Node host with a persistent disk
  // (VPS, Coolify, Docker volume) — not a serverless platform.
  adapter: node({ mode: 'standalone' }),
  // Hosts the server answers for. Behind a proxy (Coolify/Traefik) Astro only trusts the forwarded host and
  // protocol for these, and the CSRF check on CRM forms needs them: add any other domain you deploy to.
  security: { allowedDomains: [{ hostname: 'kosyrau.com' }, { hostname: '**.kosyrau.com' }, { hostname: 'localhost' }, { hostname: '127.0.0.1' }] },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es', de: 'de', fr: 'fr', ru: 'ru' } },
      filter: (page) => !page.includes('/checkout/') && !page.includes('/pay/'),
    }),
  ],
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Geist',
      cssVariable: '--font-sans',
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext', 'cyrillic'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Geist Mono',
      cssVariable: '--font-mono',
      weights: [400, 500],
      styles: ['normal'],
      subsets: ['latin', 'cyrillic'],
    },
  ],
  env: {
    schema: {
      ANTHROPIC_API_KEY: secret(),
      CAL_WEBHOOK_SECRET: secret(),
      PAYPAL_CLIENT_ID: secret(),
      PAYPAL_SECRET: secret(),
      PAYPAL_ENV: envField.enum({ context: 'server', access: 'secret', values: ['sandbox', 'live'], default: 'sandbox' }),
      LEAD_WEBHOOK_URL: secret(),
      CRM_PASSWORD: secret(),
      CRM_DB_PATH: envField.string({ context: 'server', access: 'secret', default: './data/crm.db' }),
      // CRM channels: the owner's mailbox (SMTP out, IMAP in) and a Telegram bot
      MAIL_USER: secret(),
      MAIL_PASS: secret(),
      MAIL_FROM: secret(),
      SMTP_HOST: envField.string({ context: 'server', access: 'secret', default: 'smtp.gmail.com' }),
      // a host that closes the mail ports sends through a relay: its port (often 2525) and its own login
      SMTP_PORT: envField.number({ context: 'server', access: 'secret', default: 465 }),
      SMTP_USER: secret(),
      SMTP_PASS: secret(),
      IMAP_HOST: envField.string({ context: 'server', access: 'secret', default: 'imap.gmail.com' }),
      TELEGRAM_BOT_TOKEN: secret(),
    },
  },
});
