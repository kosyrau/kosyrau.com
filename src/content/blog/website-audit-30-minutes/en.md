---
title: "What I check on a client's website in the first 30 minutes"
description: "Run a 30-minute review of your own website: eight checks from the first screen to tracking and search, with a checklist and an order of fixes."
date: 2026-10-14
tags: [Websites, Marketing]
keywords: ["website audit checklist", "how to audit a website", "quick website review", "Core Web Vitals check", "conversion audit", "small business website checklist"]
cover: ./cover.webp
coverAlt: "Engraving of a shopfront on a high street with a large display window and awning"
---

Before I suggest any work on a website, I spend 30 minutes looking at it the way a customer and a search engine would. The review is eight checks in a fixed order, and none of them needs access to the site's admin panel. Here is each check, what a pass looks like, and how to rank what you find.

## The eight checks

The order follows a visitor's path: arrive, understand, wait, act, get recorded, get an answer. Problems early in the path cost more, because every later step depends on them.

| # | Check | Minutes | A pass looks like |
|---|---|---|---|
| 1 | First screen | 3 | A stranger can say what is sold, to whom and what to do next, without scrolling |
| 2 | Speed | 4 | Core Web Vitals are rated good for real visitors |
| 3 | Phone view | 4 | Every page works with one thumb, and nothing covers the main button |
| 4 | Forms | 5 | A test enquiry gets a confirmation on screen and by email |
| 5 | Where leads go | 3 | The enquiry lands in one place, with an owner and its source attached |
| 6 | Tracking and consent | 5 | One analytics setup, conversions defined, a consent banner that does what it says |
| 7 | Search basics | 4 | Pages are indexed, titles are unique, Search Console is connected |
| 8 | Trust | 2 | Real photos, named people, reviews with a source, prices or price ranges |

Thirty minutes is enough to find the problems, and too short to fix them. The output is a list, ranked by what each problem costs.

## The first screen

Open the home page in a private browser window, look at it for 5 seconds and look away. Then answer three questions: what does this company sell, who is it for, and what should I do next. If you built the site, you cannot run this test on yourself. Ask someone who has never seen it.

A first screen passes when it has four things:

- A headline that names the product or service in the customer's words. "Kitchen countertops, measured and installed in a week" tells me more than "Excellence in every detail".
- The area served, if the business is local.
- One main button, with a verb on it.
- A phone number in the header, if customers usually call.

Then run the same test on the page your ads lead to. For paid traffic, that page is the real front door.

## Speed and the phone view

For speed, I open [PageSpeed Insights](https://pagespeed.web.dev/), paste the address and read the top block first. It shows field data: how the page performed for real Chrome users over the previous 28 days. Below it sits lab data, which is one simulated test. Field data is the one to trust, and a site with few visitors may have only the lab result.

The top block reports the [Core Web Vitals](https://web.dev/articles/vitals), three measurements that Google defines. At the time of writing they are:

- **LCP, Largest Contentful Paint.** How long it takes for the biggest thing on the screen to appear. Good is 2.5 seconds or less.
- **INP, Interaction to Next Paint.** How fast the page reacts to a tap or a click. Good is 200 milliseconds or less.
- **CLS, Cumulative Layout Shift.** How much the page jumps around while it loads. Good is 0.1 or less.

Each one is judged at the 75th percentile, which means 3 visits out of 4 have to meet the threshold. A fast result on your own office connection proves little, because the slowest quarter of your visitors decides the score.

![Engraving of an open brass pocket watch with a plain ticked dial on a coiled chain](./1.webp)

When a page fails, the cause is usually visible in the same report: a photograph of several megabytes at the top of the page, a stack of scripts for chat, pop-ups and tracking, or fonts loaded from four places. I write down the cause and move on.

Then I pick up a real phone. A narrowed desktop window does not show what a thumb runs into. Google also [indexes the mobile version](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing) of a site, so whatever is missing on the phone is missing for search.

On the phone I check that the menu opens and closes, that text is readable without zooming, that the phone number starts a call when tapped, and that no chat bubble or cookie banner sits on top of the main button. That last fault is one the site's owner never sees, because they dismissed the banner a year ago.

## Forms and the path of a lead

With the owner's permission, I send a test enquiry and mark it clearly as a test. Then I watch what happens.

On the site, I look at how many fields the form asks for, what it says when I leave one empty, and what the screen shows after I press the button. A form that clears itself without a word leaves the customer wondering whether to send it again.

After the site, I follow the message. It should produce a confirmation email to the customer and a notification to the company. The questions are simple: whose inbox did it reach, did it land in spam, and how long did it take before a person saw it.

![Engraving of a brass letter slot in a panelled door with an envelope halfway in](./2.webp)

The failure I look for hardest is the quiet one. The form works, the customer sees "thank you", and the notification goes to a mailbox that nobody opens. Nothing on the site looks broken, so nobody fixes it.

The last question is what the lead carries with it. If the enquiry arrives without the page, the ad or the search that brought it, you cannot tell which marketing works. I described the full chain in [the path of a lead](/blog/lead-path-click-to-crm), and the case for answering quickly in [speed to lead](/blog/speed-to-lead).

## Tracking and consent

Without measurement, every later decision is a guess. This check has four parts.

1. **Analytics is installed once.** Two copies of the same tag count every visit twice, and the reports look better than the business feels.
2. **Conversions are defined.** A conversion is the action you want: a form sent, a call link tapped, a purchase. If analytics counts only page views, it cannot tell a good page from a busy one.
3. **Ad platforms receive the conversion.** Otherwise the ad system optimises for clicks. The setup on the Meta side is in [Meta Ads tracking](/blog/meta-ads-tracking).
4. **The consent banner does what it says.** I click "reject" and look at whether the tags really stop.

You do not need special software for this. Every browser has a built-in panel that lists the requests a page sends, and Google's Tag Assistant shows which Google tags fire and what they pass. I reload the page and read the list.

On consent, the detail matters if you have visitors from Europe. Google's [consent mode](https://developers.google.com/tag-platform/security/guides/consent) passes the visitor's choice to Google's tags, and a banner that is only decoration does not do that. The rules on cookies and consent differ by country, so check the current ones or ask a professional.

## Search basics

Four things fit into 4 minutes.

First, I type `site:` followed by the domain into Google. The result is a rough list of the pages Google has in its index. It is rough by design: Google's own [note on the operator](https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site) says it may not return every indexed page. I am looking for surprises, such as 5 pages where there should be 50, or test pages that were never meant to be public.

Second, titles. Each page needs its own title that describes the page, and Google's [guidance on title links](https://developers.google.com/search/docs/appearance/title-link) warns against vague ones such as "Home". A site where every page is called by the company name alone has not been set up for search.

![Engraving of a wooden card catalogue cabinet with rows of small drawers, one pulled open](./3.webp)

Third, I ask who can log in to Search Console, Google's free tool that shows how the site appears in search. If nobody in the company can, that is the finding. The tool's URL Inspection feature answers the indexing question for any single page.

Fourth, I look for a leftover "noindex". It is an instruction in the page's code that tells search engines to stay away, often switched on while a site is being built. If nobody switches it off at launch, the site looks finished and Google never lists it.

## Trust

The last 2 minutes go to the question a careful buyer asks: is there a real company behind this page.

I look for photographs of the actual people, premises and work, a name and a way to reach a person, and reviews that link to the place they came from. I look for prices, or at least price ranges. A buyer who cannot find a price assumes it is high, which is one reason my own services page lists fixed prices.

I also look at dates. A news section whose last entry is 3 years old tells the visitor more than the entry itself.

## An example with made-up numbers

Take a local service company. The site gets 1,500 visits a month, 2% of visitors send an enquiry, 1 enquiry in 3 becomes a job, and an average job is worth $600.

- Enquiries: 1,500 × 2% = 30 a month.
- Jobs: 30 ÷ 3 = 10 a month.
- Revenue from the site: 10 × $600 = $6,000 a month.

The review finds three problems. The form notification goes to a mailbox that is read once a week, so 6 of the 30 enquiries are answered too late and lost. The home page takes 6 seconds to show its main image on a phone. And conversions are not tracked, while the company spends $1,000 a month on ads.

Only the first problem has a number on it today. 6 lost enquiries ÷ 3 = 2 jobs, and 2 × $600 = $1,200 a month. Fixing it means changing one email address.

![Engraving of a velvet board with a row of prize medals hanging on ribbons](./4.webp)

The other two cost money as well, but nobody can say how much, and that is the argument for doing tracking second. Once conversions are counted, the slow page gets a number too, and so does the $1,000.

## What 30 minutes cannot show

The review is triage. It tells you where to look harder, and it stays silent on several things.

It has no numbers from inside. Conversion rates, cost per lead and the pages where people leave all need access to analytics and the ad accounts.

It does not look at the code, the hosting, backups or security. A site can pass all eight checks and still run on software that was last updated years ago.

It sees one visit at one moment. A form that fails on one browser, or a page that slows down every evening, can slip through.

And it does not judge the offer. A clear, fast, well-tracked site for a service nobody wants will not sell it.

## The order of fixes

I rank the findings by one rule: fix first what loses a customer who already tried to reach you.

1. Forms, notifications and phone links that fail.
2. Measurement: analytics, conversions and consent.
3. Speed and the phone view, on the pages that get the traffic.
4. The first screen.
5. Search basics.
6. Trust material.

If 2 or 3 checks fail, repair the site you have. If most of them fail and every fix is slow on the current platform, price a rebuild and compare the two. The ranges in [what a small business website costs](/blog/website-cost-2026) help with that sum.

## Common questions

### How do I check my website speed?

Paste your address into PageSpeed Insights and read the field data at the top, on the mobile tab. It shows how the page performed for real visitors over the previous 28 days.

### What are Core Web Vitals?

They are three measurements from Google of how a page feels to a visitor: how fast the main content appears, how quickly the page reacts, and how much it shifts while loading. At the time of writing the good thresholds are 2.5 seconds, 200 milliseconds and 0.1.

### How do I know if Google has indexed my site?

Search for `site:` followed by your domain for a rough picture. For a definite answer on one page, use the URL Inspection tool in Search Console.

### How often should I review my website?

After every change that touches forms, tracking or the page template, send a test enquiry. For the full list, once a quarter is a sensible rhythm for a small company.

If you would like a second pair of eyes on your own site, [send me the address](/contact).
