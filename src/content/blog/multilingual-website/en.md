---
title: "One website, five languages: what it takes and what breaks"
description: "Plan a multilingual website: URL structure, hreflang, content stored per language, AI translation with a human check, and the faults to test for."
date: 2026-10-29
tags: [Websites, SEO]
keywords: ["multilingual website", "hreflang", "website translation with AI", "multilingual SEO", "international website structure"]
cover: ./cover.webp
coverAlt: "Engraving of a railway junction where one track fans out into five lines"
---

A second language looks like a translation job. In practice it is a structural change: every page, title, form and email now exists several times, and the versions have to point at each other correctly. This article lists what a multilingual site needs, where AI translation helps, and what breaks most easily.

## A language as a multiplier

The useful mental model is multiplication. A site with 30 pages in 1 language has 30 pages. In 5 languages it has 150, and every later change is made 5 times: a new price, a renamed service, a corrected phone number.

This site runs in English, Spanish, German, French and Russian, with English as the default. So every page written for it has to exist 5 times, say the same thing in each version, link to its siblings and stay in step when one of them changes.

That is why the decisions below are about structure first and words second.

## URLs and the default language

Every language version needs its own address. Google's guide to [multilingual sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) recommends different URLs for each language version, and advises against switching the language of one address by cookie or browser setting. A page whose language depends on who is looking cannot be shared, linked or indexed reliably.

There are three common ways to build the addresses.

| Structure | Example | Good for | The cost |
|---|---|---|---|
| Subfolders on one domain | example.com/de/ | Most small and mid-sized sites | All versions share one host |
| Subdomains | de.example.com | Versions hosted in different places | Visitors may not read the language or country from the address |
| Country domains | example.de | A business that targets one country with its own offer | A domain to buy and maintain per country, and each targets a single country |

For a company that adds languages to one site, subfolders are the least work. Google's guide lists a fourth option, a language parameter at the end of the address, and marks it as not recommended.

![Engraving of a terrestrial globe on a turned brass stand with a curved meridian arm](./1.webp)

Then choose a default language. It is the version a visitor gets when nothing else matches, and the one you write first. Decide early whether it lives at the root of the site or in its own folder, because moving it later changes every address.

One more rule from the same guide: do not redirect visitors automatically by their location or browser language. A German speaker on holiday in Spain does not want Spanish, and a redirect can stop search engines from seeing all the versions. Show a small suggestion and let the visitor choose.

## Hreflang, the map between versions

Hreflang is a piece of code that tells search engines: this page also exists in these languages, at these addresses. Without it, Google may still find the versions on its own. With it, a searcher in Germany is more likely to be shown the German page.

On a page that exists in English and German, it looks like this:

```html
<link rel="alternate" hreflang="en" href="https://example.com/pricing" />
<link rel="alternate" hreflang="de" href="https://example.com/de/pricing" />
<link rel="alternate" hreflang="x-default" href="https://example.com/pricing" />
```

Google's [rules for hreflang](https://developers.google.com/search/docs/specialty/international/localized-versions) are short and strict:

- Each version lists itself and every other version.
- The links must go both ways. If the English page points to the German one and the German page does not point back, the tags are ignored.
- Addresses are written in full, with `https://` at the front.
- The reserved value `x-default` names the page for visitors whose language matches none of the others.

The same guide says something that surprises people: Google does not use hreflang, or the language code in the page's HTML, to work out what language a page is in. It reads the visible text. The tags only connect the versions.

No one should write these tags by hand. They are generated from one list of pages and languages, so that adding a page updates every version at once.

## Content and metadata per language

Translations belong in storage, one copy per language, where a person can read and correct them. On this site the blog is a set of Markdown files, one file per language for each article. Interface text, such as menus, buttons and form labels, belongs in a dictionary per language.

The alternative, a widget that translates the page in the visitor's browser, gives you no separate address and no way to fix a bad sentence.

![Engraving of a ring of five keys, each key cut to a different shape](./2.webp)

Three things are easy to forget when the visible text is done.

The first is metadata: the page title and description shown in search results, the text that describes each image, and the preview that appears when a link is shared. A German page with an English title in Google looks like a mistake, and it is one.

The second is identity. The system has to know that the German pricing page and the English pricing page are the same page. A shared key for each page makes the language switch and the hreflang tags possible.

The third is a rule for gaps. Sooner or later a page exists in English and not yet in French. Decide in advance what a French visitor sees: the English page with a note, or nothing. Both are acceptable, and a broken link is not.

## The switch, dates and numbers

The language switch should lead to the same page in the other language. A switch that sends a reader from an article to the home page makes them search for the article again.

Label each language in its own words: Deutsch, Français, Español, Русский. Flags stand for countries, and Spanish or English belongs to many.

Formats change with the language as well. 03/04/2026 is 4 March in the United States and 3 April in most of Europe. The number written as 1,000.50 in English is 1.000,50 in German. Browsers and programming languages have a [built-in formatter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl) that takes a language code and returns the right form, so nobody should assemble dates from pieces.

Grammar reaches into the interface too. English has one form for 1 day and another for 2 days. Russian has a third: 1 день, 2 дня, 5 дней. A counter built as a number plus a fixed word will be wrong in one of them.

German is the usual stress test for layout: the words are longer, and your buttons are the first to find out.

## AI translation and the human check

AI translation has changed the cost of a second language. A model produces a fluent first version of a whole site in hours, keeps the structure of each file intact and uses the same term every time if you give it a glossary.

What it cannot judge is your market. A person who reads the language has to check these things:

1. **The form of address.** German, French, Spanish and Russian all have a formal and an informal "you". The choice sets the tone of the whole site, and it has to be the same everywhere.
2. **Trade terms.** Each industry has words that customers really use, and a literal translation is often not one of them.
3. **Search terms.** People in another country do not search for the translation of your English keyword. They search in their own phrases.
4. **Calls to action and prices.** These are short, they sit on buttons, and they carry the sale.
5. **Legal pages.** Terms, privacy and refund policies need a professional, because the law differs by country.

![Engraving of a pair of wire spectacles resting on a thick closed book](./3.webp)

The check does not have to cover every page equally. I would have a native reader go through the home page, the service and pricing pages, the forms and the automatic emails in full, and sample the rest. Each correction goes back into the glossary, so the next translation starts from a better place. It is the same division of work as in [the 60-80% rule](/blog/human-in-the-loop): the machine drafts, and a person owns what gets published.

## What breaks

| What breaks | How it shows | The fix |
|---|---|---|
| Mixed languages on a page | A German page with an English button, error message or cookie banner | Move every interface string into the dictionary, and test the error states |
| Missing pages | The switch leads to a "not found" page | A rule for gaps, and no hreflang entry for a version that does not exist |
| Versions merged in search | Only the English page appears in Google | Each version names itself as the canonical page, and hreflang goes both ways |
| Forms and emails | A French form answered by an English confirmation | Store the language with each enquiry, and translate every automatic email |
| Stale translations | The English price changed and the Spanish page shows the old one | Keep prices in one place, and mark translations that lag behind |

The third row deserves a sentence. A canonical tag tells Google which address is the main copy of a page. If every language version names the English page, you have asked Google to ignore the others. Google's [guidance on canonical pages](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) says to specify a canonical page in the same language.

The fourth row is the one that costs money. Send a test enquiry in every language, as in [the 30-minute website review](/blog/website-audit-30-minutes).

## An example with made-up numbers

Take a site with 12 pages and 20 blog articles, 32 in all, that goes from 1 language to 5.

- Pages: 32 × 5 = 160.
- Hreflang entries: each page lists 5 versions and the default, so 160 × 6 = 960.
- Words: at 800 words a page, 32 × 800 = 25,600 words, translated into 4 new languages: 102,400 words.

Now the human check. Say a reviewer reads and corrects 2,000 words an hour. Checking everything takes 102,400 ÷ 2,000 = 51 hours. Checking 8 key pages in full takes 8 × 800 × 4 = 25,600 words, or 13 hours, and the rest is sampled.

![Engraving of a heavy iron chain with one link broken open in the middle](./4.webp)

The running cost is the part people forget. If the blog adds 4 articles a month, that is 4 × 800 × 4 = 12,800 words of new translation every month, for as long as the site lives. Add those hours to the budget you set in [what a small business website costs](/blog/website-cost-2026).

## What a translated site cannot do

It cannot serve the customer. If someone writes to you in French and the answer comes back in English three days later, the French site has made a promise the company did not keep.

It does not rank by itself. Hreflang helps Google choose which version to show, and each language still has to earn its own visitors.

It does not cover local requirements. Some countries expect particular legal pages, payment methods or consumer terms, and that is a question for a professional there.

## A decision rule

Add a language when three things are true:

- Your analytics or your inbox already show demand from people who speak it.
- Someone in the company can answer an enquiry in it within a working day.
- You are ready to update every page in it each time the original changes.

If only the first is true, start smaller: one well-made landing page in that language, with a form that says plainly which language you reply in. If none are true, a better site in one language will do more for you than five thin ones.

The tool is rarely the obstacle. Astro, which this site is built with, has an [internationalisation guide](https://docs.astro.build/en/guides/internationalization/) for the routing, and most frameworks have an equivalent.

## Common questions

### Do I need hreflang tags?

If the same page exists in more than one language, they are worth adding. Google may find the versions without them, but the tags tell it which pages belong together. Every version has to list itself and all the others, and the links have to go both ways, or the tags are ignored.

### Is AI translation bad for SEO?

Not in itself. Google's [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) are aimed at pages made in bulk with little value for users, whatever tool made them. Translate your own content, have a person who reads the language check the important pages, and publish only what you would be happy for a customer to read.

### Should each language have its own domain?

For most small companies, no. Subfolders on one domain are simpler to build and maintain. A country domain makes sense when you serve one country with its own offer, prices and team.

### Should I redirect visitors by location or browser language?

Google advises against automatic redirects, because they can keep visitors and search engines from seeing all the versions. Show a small suggestion with a link to the other language, and remember the visitor's choice.

If you are planning a site in more than one language, the scope and prices of a build are on the [services page](/services).
