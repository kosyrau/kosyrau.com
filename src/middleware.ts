import { defineMiddleware } from 'astro:middleware';
import { CRM_PASSWORD } from 'astro:env/server';
import { aged, session, valid } from './lib/auth';

// /crm is the owner's private area: closed unless a password is configured and the session cookie is valid.
export const onRequest = defineMiddleware((ctx, next) => {
  const path = ctx.url.pathname.replace(/\/$/, '');
  if (path !== '/crm' && !path.startsWith('/crm/')) return next();
  if (!CRM_PASSWORD) return new Response('CRM is off: set CRM_PASSWORD in the environment.', { status: 503 });
  const token = ctx.cookies.get('crm')?.value;
  if (path === '/crm/login') return next();
  // an alert in Telegram links to a deal: after the login the owner lands on that deal, not on the Desk
  if (!valid(token, CRM_PASSWORD)) return ctx.redirect(`/crm/login${ctx.request.method === 'GET' ? `?next=${encodeURIComponent(path + ctx.url.search)}` : ''}`);
  if (aged(token!)) ctx.cookies.set(...session(CRM_PASSWORD));
  return next();
});
