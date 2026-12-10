// /sitemap.xml, the address search engines and Search Console look at first: the same index as /sitemap-index.xml
// (the sitemap integration writes that one and its sitemap-0.xml after the build, so it cannot be read from here).
// shortcut: names only sitemap-0.xml, which holds up to 45,000 URLs; list sitemap-1.xml too if the site grows past that.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${new URL('/sitemap-0.xml', site).href}</loc></sitemap></sitemapindex>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
