---
title: "SEO for AI search: how to get cited by AI Mode and ChatGPT"
description: "How AI answers choose their sources, what a small business site can do to be cited, how to measure it, and what falling clicks mean for you."
date: 2026-06-05
tags: [SEO, Marketing]
keywords: ["SEO for AI search", "generative engine optimisation", "Google AI Mode SEO", "how to get cited by ChatGPT", "AI Overviews optimisation", "GEO vs SEO"]
cover: ./cover.webp
coverAlt: "Engraving of a library reading room with tall shelves and a librarian carrying one book"
---

More searches now end in an AI answer that names a handful of sources and sends fewer visitors to everyone else. This article explains how those answers choose their sources and what a small business site can do to be one of them. It also covers the tricks that do not work, and what happens to your clicks either way.

## How an AI answer picks its sources

An AI answer is produced in 2 steps. First the system searches: it runs your question, and several related ones, against an index of web pages. Then a language model reads the pages it found and writes a reply with links to some of them.

The second step gets the attention, but the first decides who is in the room. Engineers call it retrieval, and I explain the mechanism in [RAG, fine-tuning or a long prompt](/blog/rag-vs-fine-tuning). One consequence is enough here: a page the search step never finds cannot be cited, however well it is written.

Google describes the same design in its [guide to AI features for site owners](https://developers.google.com/search/docs/appearance/ai-features). AI Overviews and AI Mode draw on the same index and ranking systems as ordinary Search. A page has to be indexed and allowed to show a snippet, and Google says no special file or markup is needed on top of that.

The guide also names a technique called query fan-out: the system splits one question into several narrower searches and gathers results for each. Ask about replacing a boiler and it may look up prices, installation time and noise separately. Each narrow search is a door that a small site can come through.

ChatGPT follows the same pattern with its own crawler, a program that visits pages and copies their text into an index. OpenAI [documents a crawler called OAI-SearchBot](https://developers.openai.com/api/docs/bots) that feeds ChatGPT's search answers, separate from the one that collects training data.

## Pages that answer one question well

Fan-out rewards a page that settles one question completely. A page that touches 12 topics lightly loses to 12 pages that each finish the job.

Start from questions your customers really ask. The sources are already inside the business: the sales inbox, call notes, the questions people ask before they sign, and the Queries list in Google Search Console.

![Engraving of an open reference book on a wooden lectern with a ribbon marker](./1.webp)

Then shape each page so that a model and a hurried person get the same thing from it:

1. Put the answer in the first 2 sentences under the heading, in plain words.
2. Follow with the detail: the numbers, the conditions, the exceptions.
3. Use one heading per sub-question, worded the way a customer would say it.
4. Put comparisons in a table and steps in a numbered list.
5. Show who wrote the page and when it was last checked.

This is ordinary good writing, and that is the point. A model tends to lift the passage that answers the question most directly. If your answer sits under 3 paragraphs of introduction, a competitor's first sentence gets quoted instead.

## Something only you can publish

A clear answer gets you considered. Being the origin of a fact gets you cited, because a model that repeats a number needs somewhere to point.

A small company has more original material than it thinks:

- Your own price ranges, with what moves a job from the low end to the high end.
- Numbers from your own work: how long a typical job takes, what fails most often, what a customer should prepare.
- Your own method: a checklist, a formula or a sizing rule you really use.
- A tool: a calculator or a short quiz that produces an answer.

This site does the same. The [payback formula](/blog/automation-payback) is a method I published with its 4 inputs and its limits, and the Lab has a calculator that runs it. Whether an AI answer quotes it is not up to me. What is up to me is that the page exists, states the method plainly and carries my name.

## Crawlable pages and structured data

None of the above matters if a crawler cannot read the page. Four checks cover most small sites.

| Check | What to look for | Where to look |
|---|---|---|
| The page is indexed | No noindex tag, no login wall, listed in the sitemap | URL inspection in Search Console |
| The text is in the HTML | The answer is readable with JavaScript switched off | The page source in your browser |
| Crawlers are allowed | robots.txt does not block Googlebot or OAI-SearchBot | yoursite.com/robots.txt |
| Structured data matches the page | Business name, address, services and prices repeat what a visitor can read | Google's Rich Results Test |

Structured data is a block of labels in the page code that tells a machine what each fact is: this is the business name, this is the price, this is the opening time. Google's guide says it is not required for AI features. I would still add it, because it removes guesswork about the basics, and it has to match the visible text anyway.

![Engraving of a wooden card catalogue cabinet with one long drawer pulled open](./2.webp)

The second check deserves a sentence more. Some sites assemble the page in the visitor's browser with JavaScript, and a crawler that does not run the script sees an empty shell. This site is built with Astro and its pages are prebuilt, so the full text is in the file a crawler downloads.

One choice belongs to you. OpenAI lists separate crawlers for search and for training, so you can allow the first and refuse the second in robots.txt. Its documentation says a change takes about 24 hours to apply.

## Mentions beyond your own site

The search step does not stop at your own pages. Reviews, directory listings, a supplier's partner page, a local news piece and a trade association's member list all describe you in someone else's words, and an answer about you can draw on any of them.

Three things are worth doing:

- Keep the name, address, phone number and list of services identical everywhere, starting with your Google Business Profile.
- Earn mentions that would exist without SEO: a talk, a job written up by a supplier, an answer in a trade forum under your real name.
- Ask customers for reviews in the normal way, and reply to them.

Bought mentions are a different thing. They are a cousin of paid links, which Google's [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) have treated as manipulation for years.

## What to measure

Measurement is the weak part of this subject, and it is better to know that at the start.

Google Search Console has counted appearances in AI Overviews and AI Mode inside its normal Performance totals, without separating them. On 3 June 2026 Google [announced dedicated generative AI reports](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports) that show impressions in those features by page, country and date. They are rolling out to a subset of sites first, so your property may not have them yet.

Bing Webmaster Tools has an [AI Performance report](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview), in public preview since February 2026. It counts how often your pages are cited in Copilot and in Bing's AI summaries. It reports citations, not clicks.

For ChatGPT, the number you can rely on is the visits it sends. ChatGPT tags its links with utm_source=chatgpt.com, so they appear in your analytics as a separate source.

With that in mind, I would track 4 numbers once a month:

1. **Citation rate.** Keep a fixed list of 20 customer questions. Ask each in AI Mode and in ChatGPT, and note whether your site is among the sources.
2. **Impressions in AI features**, where the report is available.
3. **Visits from AI sources** in your analytics.
4. **Enquiries by source.** Add "How did you hear about us?" to the form, with "an AI assistant" among the options.

The fourth number is the one that pays the bills.

![Engraving of a tide gauge post in shallow water with a rowing boat](./3.webp)

How to follow an enquiry from the first click to the sale is covered in [the path of a lead](/blog/lead-path-click-to-crm).

## An example with made-up numbers

Take a made-up company that installs heat pumps, with 12 staff and a site of 30 pages. Every number below is invented to show the arithmetic.

The owner writes down 20 customer questions and tests each in AI Mode and in ChatGPT: 40 answers. The company is cited in 4 of them: 4 ÷ 40 = 10%.

Over 3 months the team rewrites 8 pages answer-first, publishes a price table built from its own jobs and removes a robots.txt rule that blocked one crawler. The same test now finds 14 citations: 14 ÷ 40 = 35%.

Search Console tells a less cheerful story. Clicks from Google fall from 1,500 a month to 1,275, a drop of 225, or 15%.

The enquiry count settles it. Before, 2% of visitors sent an enquiry: 1,500 × 0.02 = 30 a month. After, the visitors are fewer but better informed, and 2.6% enquire: 1,275 × 0.026 = 33 a month.

Traffic went down and enquiries went up by 3. In a real company that last line could just as easily come out flat or lower, which is why you count enquiries and not clicks.

## What does not work and what this cannot fix

Every change in search produces a market in shortcuts. These are the ones I would not pay for.

- **Hidden text.** White text on a white background, or instructions to the model tucked into the code, is the oldest trick there is. Google's spam policies name hidden text directly, and a page caught using it can lose its place in ordinary results too.
- **Pages by the hundred.** Generating a page for every variation of a question, each with the same thin answer, is what Google calls scaled content abuse.
- **A special file for AI.** Google's guide says no new machine-readable file is needed to appear in its AI features.
- **Guaranteed citations.** Nobody outside these companies controls which sources an answer shows, and the same question can return different sources an hour later.

Most of these share a pattern. The trick is aimed at the machine, while the systems are designed to reward pages written for people.

![Engraving of a conjurer's top hat upturned beside white gloves and a wand](./4.webp)

There is also something honest work cannot fix. Being cited does not bring back the clicks that AI answers remove. In a [Pew Research Center study](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) of the browsing of 900 US adults in March 2025, people clicked a search result in 8% of visits to a results page with an AI summary, against 15% without one. They clicked a link inside the summary in 1% of visits.

That is one study in one country, so treat it as a direction, not a forecast for your site.

The pages I expect to lose most are the ones that answered a simple question and nothing more: a definition, an opening time, a conversion table. The pages that hold up are the ones a person still needs to visit: a price for their own case, a booking, a calculator, a portfolio.

So the goal shifts. Fewer visits arrive, and some of those visitors have already read a summary that named you.

## A decision rule

Do this work if customers research before they buy from you, if you have material nobody else can publish, and if you can count enquiries by source. An afternoon a week for 3 months is a sensible first budget.

Leave it for later if your site cannot yet be crawled properly, or if nobody records where enquiries come from. Fix those first, because they pay back in ordinary search too.

Be wary of any separate "AI SEO" package that does not start with your pages and your measurement. Google's own guide says the usual SEO practices still apply.

## Common questions

### Is SEO for AI search different from normal SEO?

Mostly not. On Google the same index and the same quality signals feed both, so a crawlable site with clear, original pages is the base for each. The difference is in emphasis: answer-first writing, facts of your own, and counting citations as well as clicks.

### Do I need an llms.txt file?

Not for Google. Its guide says no special AI file is needed to appear in AI Overviews or AI Mode. Adding one does no harm, but I would spend that hour on a page that answers a customer question.

### How do I check whether ChatGPT mentions my business?

Ask it the questions your customers ask, in a new chat, and note the sources it lists. Repeat every month with the same list, because answers vary from one run to the next. In your analytics, look for visits with chatgpt.com as the source.

Start with 20 questions and one afternoon of testing: it costs nothing and shows where you stand. If you want the whole path from search to sale joined up and measured, that is what the [Growth System](/services) covers.
