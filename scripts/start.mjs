// The production start: the site's server, then one call to /api/health so the CRM loads at once and its timers
// (rules, inbox, digest, backup) run from the first minute after a deploy, not from the first visit to the CRM.
await import('../dist/server/entry.mjs');
const url = `http://127.0.0.1:${process.env.PORT ?? 4321}/api/health`;
for (let i = 0; i < 60 && !(await fetch(url).then((r) => r.ok, () => false)); i++) await new Promise((r) => setTimeout(r, 1000));
