---
title: "Astro for business websites: why this site loads fast"
description: "How Astro builds pages ahead of time and sends little JavaScript, what that does for speed, search and hosting, and when to pick another tool."
date: 2026-11-22
tags: [Websites, Tools]
keywords: ["Astro framework", "Astro for business websites", "fast static website", "Astro vs Next.js", "Core Web Vitals", "static site generator"]
cover: ./cover.webp
coverAlt: "Engraving of a print shop with an iron hand press and stacks of printed sheets"
---

Many business websites are built like applications, although all they do is show text, pictures and a form. The visitor pays for that with seconds of waiting. This article explains how Astro avoids the problem, how this site uses it, and when a different tool is the right choice.

## Two ways to deliver a page

A web page reaches a visitor in one of two ways.

In the first, the server sends finished HTML. HTML is the text and structure of a page, ready to display. The browser receives it and shows it.

In the second, the server sends a nearly empty page and a large bundle of JavaScript. JavaScript is code that runs in the visitor's browser. The browser downloads the bundle, runs it, and only then does the page appear.

The second way suits real applications: mail clients, online editors, dashboards. There it earns its cost, because the screen changes with every click. On a page that explains your services, it makes a phone do assembly work before anyone can read a sentence.

A printer in the 1800s set the type once and then pulled as many copies as the town needed. Nobody asked each reader to set the type again at home. A prebuilt page is the printed copy. A page rendered in the browser is a box of type with instructions.

## What Astro does

Astro is a framework, a set of tools for building websites. Its documentation calls it [the web framework for building content-driven websites](https://docs.astro.build/en/concepts/why-astro/) such as blogs, marketing sites and online shops. Three of its habits matter to an owner.

**It builds pages ahead of time.** By default, Astro pages are [prerendered at build time as static pages](https://docs.astro.build/en/guides/on-demand-rendering/). The build is a step that runs once after each change and turns the source files into finished HTML. Visitors receive the result, and no code has to run for them.

**It sends little or no JavaScript.** Developers still build pages from components, the reusable blocks such as a header, a price card or a footer. Astro renders each of them to plain HTML and CSS and strips the JavaScript unless the developer asks to keep it.

![Engraving of a small rocky island with a hut and a rowing boat](./1.webp)

**It adds interactivity in small, separate places.** The documentation calls them islands: [an island is an enhanced UI component on an otherwise static page of HTML](https://docs.astro.build/en/concepts/islands/). A calculator, an image carousel or a chat window gets its own small script. The rest of the page stays static, and the developer can tell an island to load only when the visitor scrolls to it.

Astro also does not force a choice of component library. Its documentation lists React, Preact, Svelte, Vue and Solid among the supported ones, so a developer's existing skills carry over.

Pages that must be computed for each request are possible too. A developer marks them one by one, and they run on a server while everything else remains prebuilt.

## Speed, search and hosting cost

These three habits have plain consequences.

| Question | Prebuilt pages | App rendered in the browser |
| --- | --- | --- |
| When the page is assembled | Once, at build time | On every visit, on the visitor's device |
| What arrives first | The finished page | A shell and a script that builds the page |
| What a crawler receives | The full text in the first response | Often a shell that needs scripts to fill it |
| What hosting has to do | Hand out files | Hand out files, or run code for each request |
| Where it struggles | Screens that change with every click | Slow phones and weak connections |

**Speed.** Google measures real visits with three numbers called [Core Web Vitals](https://web.dev/articles/vitals). The main content should appear within 2.5 seconds, the page should respond to a tap within 200 milliseconds, and the layout should not jump around. A page with little JavaScript has a head start on the first two, because the phone has less to download and less to run.

![Engraving of a brass stopwatch lying beside a coiled post horn](./2.webp)

**Search.** The text is in the HTML from the first response, so a crawler that does not run scripts still sees everything. On ranking, Google's own guidance on [page experience](https://developers.google.com/search/docs/appearance/page-experience) is measured: Core Web Vitals are used by its ranking systems, good scores do not guarantee a top position, and relevant content comes first. Speed will not rescue a thin page. It helps when you compete with pages that are as useful as yours.

**Hosting.** Prebuilt pages are files. Any web server can hand them out, and a network such as Cloudflare can keep copies close to visitors. A spike in traffic means more file downloads, with no database working harder for each visitor. That keeps the hosting bill small and predictable, which matters when you add up [what a small business website costs](/blog/website-cost-2026).

## How this site is put together

This site is built with Astro. The pages are prebuilt, and the blog is a folder of Markdown files, one per language.

Server code runs in only three places: the CRM, the AI chat and checkout. Each has a reason.

[The CRM I built for this site](/blog/building-my-own-crm) has to store leads. The chat has to call an AI model with a key that must never reach the browser. Checkout has to talk to the payment provider and record the result.

Everything else is static, including the page you are reading. The site is [self-hosted with Coolify](/blog/self-hosting-with-coolify) with Cloudflare in front, and every push to the main branch rebuilds the pages and deploys them.

The interactive parts follow the same logic. The [payback calculator](/lab#roi) is a good example: a small tool that needs code in the browser, sitting on a page that is otherwise prebuilt. That is the pattern in miniature. Interactivity is the exception, and the page is fast because exceptions are rare.

## Content as Markdown files

Markdown is plain text with a few marks: a hash sign for a heading, square brackets for a link. An article on this site is a set of such files, one for each of the five languages: English, Spanish, German, French and Russian.

Each file starts with a short block of fields: the title, the description, the date and the tags. The body follows. The articles have no admin panel and no content database behind them.

Astro groups such files into [content collections](https://docs.astro.build/en/guides/content-collections/) and can check every file against a schema, which is a list of required fields. A file that breaks the schema produces an error at build time, so a missing date is caught before the page is published.

![Engraving of five bound books standing in a row between two bookends](./3.webp)

This arrangement has four benefits. The content sits in the same repository as the code, with full history. There is no CMS to update or to defend against attacks. A translation is one more file next to the original. And text files are easy for any tool to read and write, AI tools included.

It has costs too. Publishing means committing a file and waiting for a build, which is natural for a developer and strange for a marketing manager. If several non-technical people publish every day, add a content management system on top or choose a tool with an editor built in. The wider trade-offs of five languages are in [one website, five languages](/blog/multilingual-website).

## An example with made-up numbers

Take two versions of the same services page. Both carry 250 KB of HTML, styles and compressed images. The app-style version adds 900 KB of JavaScript. The prebuilt version adds 40 KB for one island, a contact form.

Take a visitor on a weak mobile connection of 1.6 megabits per second. Divide by 8 and you get 200 KB per second.

- App-style: (250 + 900) ÷ 200 = 5.75 seconds to download.
- Prebuilt: (250 + 40) ÷ 200 = 1.45 seconds to download.

The difference is 4.3 seconds, and that is before the phone runs the 900 KB of code, which takes more time on a cheap device. Against a target of 2.5 seconds for the main content, the prebuilt page has room to spare. The app-style page has missed the target before it starts working.

Real pages vary, and a careful team can make an app-style site much lighter than this. The example shows the direction and the size of the effect. Run a page speed test on your own pages before you decide anything.

## Where Astro is the wrong tool

Astro is built for content. It is the wrong starting point when the product is the interface.

A dashboard with live data, an online editor, a booking system with many dependent steps: in these, most of the screen changes with every click and the state has to survive from one view to the next. Astro's own documentation says that most modern frameworks were designed for web applications and excel at application-like experiences in the browser. For such a product, start with one of them.

![Engraving of a claw hammer lying beside three screws on a workbench](./4.webp)

The CRM on this site is its most app-like part. It is small, so it lives inside the same project. If that kind of screen were the main product, I would choose differently.

Astro is also a poor fit when the people matter more than the pages. If your editors know WordPress and publish daily, or your shop depends on a dozen ready-made extensions, a move would cost more than it returns. I work with WordPress, Shopify and WooCommerce as well, and I would not move a working shop for the sake of a speed score.

Size is a limit as well. Every change starts a build, and a build takes longer as the number of pages grows. A site with a few hundred pages will not notice. A catalogue with tens of thousands of pages needs a plan for it.

Finally, Astro does not write the content or make the design. A slow site with weak copy becomes a fast site with weak copy.

## A rule for choosing

Choose Astro, or another tool that builds pages ahead of time, when all three are true:

- most pages are content that changes weekly or less often;
- visitors arrive from search and ads, many of them on phones;
- interactivity is limited to a few parts, such as forms, calculators or a chat.

Choose an application framework when most screens sit behind a login and respond to every click. Stay with WordPress or a hosted shop when non-technical people publish every day or when ready-made plugins do most of the work.

Many companies need both: a prebuilt public site and a separate application behind the login. That split is normal and usually the cheapest to run.

## Common questions

### Is Astro good for SEO?

It gives search engines what they want from the technical side: full text in the HTML, fast loading and clean pages. It does not replace useful content, sound structure or links from other sites. Think of it as removing an obstacle.

### Is Astro faster than WordPress?

A well-tuned WordPress site with caching can be fast, and a careless Astro site can be slow. The difference is the default. Astro starts from static pages with no scripts and makes you add weight on purpose, while a typical WordPress site gains weight as plugins are added.

### Can a non-developer edit an Astro site?

Yes, with help. Editing a Markdown file is simple, but publishing goes through the code repository. Teams without a developer usually connect a content management system so that editors get a familiar screen.

### Does an Astro site need a server?

A fully prebuilt site does not: it is a folder of files that any static hosting can serve. A server is needed only for the parts that run code on request, such as a form handler, a chat or checkout.

If your site is slow and you want to know whether a rebuild would pay for itself, the options and fixed prices are on the [services page](/services).
