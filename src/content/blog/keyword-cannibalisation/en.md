---
title: "Keyword cannibalisation: how to find it and fix it"
description: "Find pages of your own site that compete for one search query in Google Search Console, choose the page that should win and fix the rest."
date: 2026-09-13
tags: [SEO, Websites]
keywords: ["keyword cannibalisation", "keyword cannibalization", "fix keyword cannibalisation", "find cannibalisation in Search Console", "pages competing for the same keyword"]
cover: ./cover.webp
coverAlt: "Engraving of two windmills standing close together on one hill, one with still sails"
---

When two pages of your site answer the same search, Google has to pick one, and it may pick the weaker page or keep changing its mind. Neither page then ranks as well as one good page would. This article shows how to find such pairs in Google Search Console, choose the winner and fix the rest.

## What cannibalisation is and is not

Keyword cannibalisation means that several pages of one site compete for the same search query. Picture a miller who builds a second windmill right behind the first. Both now share one wind, and each turns more slowly than a single mill would.

The word that matters is "compete". Two pages can contain the same keyword and live in peace. A category page for kitchen countertops and a guide to cleaning a quartz countertop share a phrase, but the people searching want different things. That want has a name, search intent: what the person is trying to get done. Cannibalisation is two pages with one intent.

It is also not a problem when two of your pages hold positions 1 and 2 for a query. That is a good day. Leave it alone.

The real thing has three symptoms:

- The page that ranks for a query keeps changing between two of your URLs.
- Both pages sit somewhere on the second page of results and neither climbs.
- The wrong page ranks: a blog post where you wanted the service page.

The cost is plain division. The links from other sites, the internal links and the clicks that could support one page are split between two, and Google gets two half-answers where it wanted one.

## Where it comes from

Cannibalisation is a side effect of a site that grows. Nobody plans it. A site rarely stays the size it was when it was [first built and paid for](/blog/website-cost-2026), and every new page is a chance to repeat an old one.

![Engraving of two identical brass compasses side by side with needles pointing different ways](./1.webp)

The usual sources are few. A blog covers the same topic three times in three years. Service pages differ only by the name of a city. Each colour or size of a product gets its own page. Tag and category archives list the same posts. An old guide and its updated version are both still live.

AI writing tools speed all of this up, because the tenth article on a topic now takes minutes to produce.

## How to find it in Search Console

Google Search Console is Google's free tool that shows which searches bring up your site. Its [Performance report](https://support.google.com/webmasters/answer/7576553) lists queries and pages with their clicks, impressions (the times your result was shown) and average position.

Check one query at a time:

1. Open the Performance report for search results. The default view covers the past 3 months, which is enough for a first pass.
2. On the Queries tab, find a query that matters to the business and click its row. The report is now filtered by that query.
3. Switch to the Pages tab. You now see every URL of yours that was shown for the query, with its own clicks, impressions and position.
4. If one URL has almost all the impressions, there is nothing to fix. If two or more share them, write the pair down.
5. Keep the query filter, add a page filter for the first URL and open the Dates tab. Repeat for the second URL. If one page is shown on the days when the other is not, they are swapping.

The report can also set two pages side by side. Google's guide to [filtering and comparison](https://support.google.com/webmasters/answer/17011165) shows how.

![Engraving of a brass magnifying glass lying on a rolled map beside a pair of dividers](./2.webp)

One note on reading the figures. When rows are grouped by page, Search Console counts per page. When they are grouped by query, it counts for the site as a whole. The totals on the two tabs will differ, and that is not a fault.

Query by query is slow. On a site with hundreds of pages, ask a developer or use an SEO tool to pull every query with its pages into one table, then filter for queries with 2 or more URLs. For a quick look without any tool, search Google for `site:yourdomain.com` followed by the keyword and see how many of your pages come up.

## How to read what you find

Most of what turns up needs no action. This table separates the cases.

| What you see for one query | What it means | What to do |
|---|---|---|
| One page has 90% or more of the impressions | Normal | Nothing |
| Two pages, both in the top 3 | You hold two places | Nothing |
| Two pages share the impressions, positions swap, both below the top 5 | Cannibalisation | Choose a winner and fix |
| The wrong type of page ranks | Intent mismatch | Re-target, fix internal links |
| Many URLs with a few impressions each | Archives or near-copies | Consolidate |

The thresholds are mine and they are rough. Use them to sort the list, not to settle arguments.

## The page that wins

Choose the winner on four criteria, in this order:

1. The match with what the searcher wants. Search the query yourself. If the first page of results is all guides, a product page will struggle there, and the reverse is true too.
2. The clicks each page already gets for the query.
3. The links from other sites. They are hard to earn a second time.
4. The worth of each page to the business.

When the first and the last disagree, intent wins. You cannot make a service page rank where people want to read. Put the guide there and let it link to the service page.

## The four fixes

**Merge and redirect.** This is for two pages with the same intent. Move the best parts of the weaker page into the winner, then set a permanent redirect, known as a 301, from the old URL to the winner. Google [treats a permanent redirect](https://developers.google.com/search/docs/crawling-indexing/301-redirects) as a signal that the target is the page to show in results. Do not simply delete the weaker page, because its visitors and links would land on an error.

**Re-target.** This is for a page worth keeping that drifted onto the wrong query. Rewrite its title, headings and opening for a different, more specific query, and take the contested phrase out of the title.

**Canonical tag.** This is for near-copies that must both stay for visitors: a product in two colours, a print version, a filtered list. The tag is a line in the page's code that names the preferred URL. Google's [guide to canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) calls redirects and the canonical tag strong signals and a sitemap entry a weak one. A signal is not a command, and the tag only suits pages that are close to identical. It will not settle two different articles.

![Engraving of two ropes spliced into a single thicker rope with a marlinspike lying beside](./3.webp)

**Internal links.** Every link inside your site that uses the query as its anchor text, the clickable words, should point to the winner. The losing page should link to the winner too. Google's guide gives the same advice: link to the canonical URL, not to the duplicate.

Most repairs combine two of these, usually a merge and a round of internal links.

## An example with a made-up site

A made-up flooring installer has three pages that appear for "engineered wood flooring cost". These are 3 months of Search Console data for that query.

| Page | Impressions | Clicks | Average position |
|---|---|---|---|
| /blog/engineered-wood-flooring-cost | 1,900 | 38 | 11.2 |
| /blog/how-much-is-engineered-wood | 1,400 | 21 | 13.5 |
| /services/engineered-wood-flooring | 700 | 6 | 18.4 |

Together that is 4,000 impressions and 65 clicks, so 65 ÷ 4,000 = 1.6% of impressions become a visit. By date, the two blog posts take turns. The service page, at 18.4, was never a real contender for this query.

The first page of results for this query is full of price guides, so a guide wins. The first post has more clicks and, in this story, the only links from other sites. The second post is merged into it and its URL gets a 301 redirect.

The service page stays, because it sells. It is re-targeted to "engineered wood flooring installation" plus the city, the word "cost" leaves its title, and it links to the guide with the anchor "engineered wood flooring cost". The guide links back to the service page.

Success, 2 months later and still made up, would look like this: one page with 3,600 impressions, an average position of 7.5 and 126 clicks, which is 126 ÷ 3,600 = 3.5%. That is fewer impressions, because two listings became one, and about twice the clicks.

Failure would look like one page at position 11, as before. Then cannibalisation was not what held the page back, and the content or the links need work. You have lost little: there is one duplicate fewer to maintain.

## What the method cannot tell you

Search Console leaves some queries out of the report to protect users' privacy, and a position is an average. A page shown at 11.2 was sometimes at 6 and sometimes at 20.

Swapping is not always harm. Results differ by place and device, and a second page showing up now and then is normal. On a query with 50 impressions a month, any pattern is noise.

A merge is hard to undo, and nobody can promise where the merged page will rank. A dip while Google reprocesses the change is possible.

The report also says nothing about AI answers. How pages get quoted there is a separate subject, which I covered in [SEO for AI search](/blog/seo-for-ai-search).

## A keyword-to-page map

Prevention is a spreadsheet. It has one row for every page that should rank for something, and four columns: the URL, the one primary query, the intent (buy, compare, learn or find a place) and 2 or 3 secondary queries.

The rule is one primary query, one page. Before anybody writes a new page, they search the map. If the query is taken, the existing page gets improved and no new one is added.

![Engraving of an apothecary cabinet of small drawers with one drawer pulled open](./4.webp)

On a site with a blog I would start the map before the second article, not after the fiftieth. It takes minutes per page, and it is the only tool here that works before the problem exists. It also makes a useful brief for whoever writes next, person or machine.

## A rule for when to act

Act when four things are true. The query matters commercially. Two or more pages share its impressions and none holds 80% of them. Both sit below the top 5. And the pattern has lasted through the whole 3 months.

Leave it alone when both pages rank high or the numbers are tiny. If the list is long, start with the queries closest to a sale: the ones that contain a price, a cost, a place or the name of a service.

Make one fix at a time, write down the date, and look again after 6 to 8 weeks.

## Common questions

### Is it bad to have two pages ranking for the same keyword?

Not by itself. If both are near the top, you hold two places. It is a problem only when the pages serve the same intent and neither ranks well.

### Does a canonical tag fix keyword cannibalisation?

Only for pages that are almost identical, such as product variants. For two different articles on one topic, merge them and redirect the old URL.

### Should I delete the weaker page?

Not without a redirect. Move its useful parts into the winner first, then point the old URL to the winner with a 301.

### How long does it take to see a result after merging pages?

Google has to crawl both URLs again and process the redirect. I leave it 6 to 8 weeks before judging, and I change nothing else on those pages in the meantime.

If two of your own pages are sharing one wind, the repair is usually small: a merge, a redirect and a few links. For help with the map or the fixes, see the [services page](/services).
