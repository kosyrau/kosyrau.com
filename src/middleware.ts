import { defineMiddleware } from 'astro:middleware';
import { CRM_PASSWORD } from 'astro:env/server';
import { valid } from './lib/auth';

// /crm is the owner's private area: closed unless a password is configured and the session cookie is valid.
export const onRequest = defineMiddleware((ctx, next) => {
  const path = ctx.url.pathname.replace(/\/$/, '');
  if (path !== '/crm' && !path.startsWith('/crm/')) return next();
  if (!CRM_PASSWORD) return new Response('CRM is off: set CRM_PASSWORD in the environment.', { status: 503 });
  if (path === '/crm/login' || valid(ctx.cookies.get('crm')?.value, CRM_PASSWORD)) return next();
  return ctx.redirect('/crm/login');
});
