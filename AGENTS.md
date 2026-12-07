## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Working on this site

- The owner writes in Russian: reply in Russian. The site is English by default, with ES, DE, FR and RU; every text change goes into all five files in `src/i18n/`.
- A push to `main` is a production release. Commit and push only when the owner says so, each time anew.
- Several agent sessions often share this checkout on `main`. Commit only your own files and your own hunks of shared files; never stash, reset, switch branches or `git add -A`. Check the build on a copy of what you are about to commit (`git checkout-index -a --prefix=<tmp>/`), not on the working tree.
- Never read or print values from `.env`. Keys and passwords are set by the owner in the hosting panel.
- Nothing invented on the pages: no made-up testimonials, metrics, prices or legal facts.
- Both themes and all five languages must work on every page; check at 1440 and 390 wide before reporting.
- The engravings and their moving details: `src/data/art.ts`, `src/styles/art.css`, `scripts/art.mjs` (their header comments explain the rules). A detail sits exactly on what is drawn.
- Run `pnpm test` before a commit.
- On the owner's machine the project state, decisions, open items and check scripts are in `docs/HANDOFF.md` (`docs/` is not in the repository). Read it first when it is there.
