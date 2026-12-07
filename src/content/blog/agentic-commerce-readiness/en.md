---
title: "Agentic commerce: preparing an online store for AI shoppers"
description: "Prepare a small online store for AI shopping assistants: clean product data, structured data, policies, feeds and reviews, and what can wait."
date: 2026-05-12
tags: [E-commerce, AI]
keywords: ["agentic commerce", "AI shopping agents", "ChatGPT shopping", "prepare an online store for AI", "product feed optimisation", "structured data for products"]
cover: ./cover.webp
coverAlt: "Engraving of an apothecary shop with rows of drawers and an errand boy"
---

Some of your customers now ask an AI assistant what to buy, and the assistant reads your store before any person does. Over the past year the large platforms have opened ways for stores to appear inside those assistants, and the rules have already changed more than once. This article explains where things stand in spring 2026 and what a small store can usefully do this month.

## What agentic commerce means

Agentic commerce is shopping in which an AI assistant does part of the work for a person. It finds products, compares them and, in some cases, starts or completes the purchase. "Agentic" comes from agent: an AI that can take actions as well as answer questions. I described what agents can and cannot do in [AI agents for small business](/blog/ai-agents-for-small-business).

A useful picture is the errand runner. You send someone to the shops with a list: a waterproof jacket, under $150, delivered by Friday. The runner does not admire window displays. They read labels, ask the price, check the stock, and walk next door when a shop cannot answer.

There are three levels, and they are at different stages.

1. **Discovery.** The assistant recommends products and links to them.
2. **Handover.** The assistant sends the shopper to your checkout to pay.
3. **Agent checkout.** The purchase is completed inside the assistant.

## The state of play in spring 2026

Three announcements shape the picture. Everything in this section is the position at the time of writing, and these programmes move fast, so read each platform's own pages before acting.

| Platform | What it has said | What it means for a small store |
| --- | --- | --- |
| OpenAI (ChatGPT) | March 2026: focus on product discovery, merchants keep their own checkout | The sale still happens on your site |
| Shopify | March 2026: Agentic Storefronts opened to merchants, managed in the admin | Shopify stores are connected by the platform |
| Google | January 2026: a new protocol and a checkout on eligible listings | A Merchant Center feed is the way in |

**OpenAI.** On 24 March 2026 OpenAI wrote that the first version of its in-chat checkout, Instant Checkout, "did not offer the level of flexibility" it wanted. It said it is [allowing merchants to use their own checkout](https://openai.com/index/powering-product-discovery-in-chatgpt/) while it concentrates on product discovery, with merchants sharing product feeds through its Agentic Commerce Protocol.

**Shopify.** The same day, Shopify announced that [millions of merchants can sell to ChatGPT users](https://www.shopify.com/news/agentic-commerce-momentum) through Agentic Storefronts, managed from the Shopify admin with no extra apps. Products are found through Shopify Catalog, the purchase is completed on the merchant's own checkout, and Shopify says there are no transaction fees beyond standard processing rates. The announcement also names Microsoft Copilot, AI Mode in Google Search and the Gemini app as channels.

**Google.** In January 2026 Google [introduced the Universal Commerce Protocol](https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/), developed with Shopify, Etsy, Wayfair, Target and Walmart, and announced a checkout on eligible product listings in AI Mode and the Gemini app. It starts with eligible US retailers, and the retailer remains the seller of record.

![Engraving of a wicker errand basket with a folded list tucked under the lid](./1.webp)

A protocol here is an agreed format that lets two programs understand each other. I explained one of them in [MCP in plain words](/blog/mcp-for-business-owners).

My reading of all this: discovery inside assistants is real, and checkout inside assistants is still unsettled. Within months, one of the largest players moved from "buy in the chat" back towards "buy on the merchant's site". What stays the same on every route is the starting point, which is product data a machine can read.

## Product data

An assistant chooses on data. If the label does not say it is the 500 ml bottle, the runner skips it.

I have worked on both main platforms: conversion optimisation and content automation for [GreekLife.Store](/work/greeklife) on Shopify, and conversion optimisation and analytics for [Grumpy Dad Co.](/work/grumpy-dad-co) on WooCommerce. The catalogue work below is the same on either.

- **Titles that say what the thing is.** Brand, product type and the key attribute: "Linen apron, navy, adjustable". A poetic name alone tells a machine nothing.
- **Descriptions that answer buyers' questions.** Who it is for, what it is made of, dimensions, compatibility, what is in the box, how to care for it.
- **Attributes in fields.** Size, colour, material and weight belong in their own fields or variants, where software can filter on them.
- **Identifiers.** Fill in the brand and the GTIN, the number under the barcode, wherever a product has one.
- **One clear image.** At least one picture should show the product alone, without props that hide its shape.
- **True price and stock.** A wrong price is worse than a missing one, because the shopper finds out at the checkout.

## Structured data

Structured data is a small block of code on a product page that repeats the key facts in a format machines read without guessing. Shoppers never see it.

Google documents exactly what it wants for [merchant listings](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing): the product name, an image and an offer with a price and currency are required, and brand, GTIN, shipping details, return policy, ratings and reviews are recommended. Most Shopify and WooCommerce themes add the basics. The recommended fields are where the gaps usually are.

![Engraving of a paper parcel tied with string, a blank luggage tag attached](./2.webp)

To see what a page declares today, paste a product address into Google's Rich Results Test and compare the result with that list. Ten minutes on your 3 best sellers shows whether the theme is doing its job.

No assistant publishes its full recipe, so I cannot promise that any one field moves a product up. Structured data is still the cheapest way to state price, availability and identifiers without ambiguity, and it helps in ordinary search too.

## Policies a machine can read

The runner's second question, after "how much", is "what if it does not fit". Shipping, returns and warranty should be plain text pages with numbers in them: the cost, the delivery time by country, the return window, who pays for the return.

Avoid policies inside images or PDF files, and avoid vague lines such as "returns accepted in most cases". If a person has to email you to learn the return window, an assistant cannot learn it at all.

On Shopify, fill in the policy pages in the admin. On any platform, the same facts can be repeated in structured data, where Google's documentation covers return and shipping policies.

## Feeds, reviews and crawlers

A product feed is a file or connection that lists every product with its fields and is sent to a platform on a schedule. It is how your catalogue reaches a system without that system crawling your site.

For Google, the feed goes to Merchant Center, and Google has said it is adding new attributes there for conversational shopping. For ChatGPT, OpenAI says Shopify merchants are already covered through Shopify Catalog. WooCommerce said in October 2025 that it is [working with Stripe to support the Agentic Commerce Protocol](https://developer.woocommerce.com/2025/10/03/ai-agentic-commerce-in-woocommerce/), so on a Woo store the Merchant Center feed is the practical first step today. The wider platform differences are in my [Shopify or WooCommerce comparison](/blog/shopify-vs-woocommerce).

Reviews matter for a simple reason: an assistant asked whether a jacket runs small can only answer from what buyers wrote. Keep real reviews as text on the product page, and never invent them.

![Engraving of a brass shop door bell on a curved spring above a doorway](./3.webp)

Last, check the door. A file called robots.txt tells crawlers what they may read. OpenAI [documents its crawlers](https://developers.openai.com/api/docs/bots) separately: OAI-SearchBot is for search, and sites that opt out of it are not shown in ChatGPT search answers, while GPTBot collects training data and can be blocked on its own. A blanket "block all AI bots" rule, added by a plugin or a security setting, may be hiding the store from the very assistant your customers use.

## A catalogue audit with made-up numbers

Take a store with 300 products. Export the catalogue to a spreadsheet and mark each product against five checks.

| Check | Products failing | Minutes each | Hours |
| --- | --- | --- | --- |
| Title names the product type and key attribute | 90 | 3 | 4.5 |
| Description answers size, material and use | 150 | 8 | 20 |
| Brand and GTIN filled in | 210 | 2 | 7 |
| Size and colour stored as attributes | 60 | 5 | 5 |
| Main image shows the product alone | 45 | 10 | 7.5 |
| **Total** | | | **44** |

At $25 an hour, 44 hours is $1,100. That is too much for one week in a small team, so rank it. Suppose 60 of the 300 products, one fifth, bring 70% of revenue. Fixing those first takes about a fifth of the time: 44 × 0.2 = 8.8 hours, or $220.

That is a realistic first week. The remaining 35 hours can be spread over the next two months, and an AI tool can draft the descriptions as long as a person checks every fact against the real product.

## What to wait on

Some work is better left until the ground stops moving.

- **A custom connection to a checkout protocol.** The platforms are building these for their merchants, and the terms changed within months. Unless you run your own platform, let yours do it.
- **Services that promise a position inside an assistant.** None of the assistants publishes how it ranks products, so nobody can guarantee a place.
- **A redesign "for agents".** A page that is clear to a person and carries clean data is already readable by a machine.

Waiting is not the same as ignoring. Read your platform's announcements once a month, and switch a new channel on when it arrives inside the admin you already use.

## What this checklist cannot do

Clean data makes a product eligible to be found. It does not make an assistant recommend it. Price, delivery time and what buyers say still decide that, as they do with human shoppers.

![Engraving of a stack of small apothecary drawers, one pulled open](./4.webp)

Measurement is thin as well. Some orders arrive with an assistant named as the referrer, and many conversations that influenced a purchase leave no trace.

Geography matters too. These programmes started in the United States, so a store that sells only in Europe or Canada may see little change yet.

## A decision rule

If a task also makes the product page better for a human buyer, do it now. If it only makes sense once agents buy by themselves, wait until your platform ships it.

By that rule, product data, structured data, policies, the feed, reviews and the robots.txt check are this month's work. None of it is wasted if assistants take longer than expected, because the same data feeds Google Shopping and ordinary search.

## Common questions

### What is agentic commerce?

It is shopping in which an AI assistant finds, compares and sometimes buys products for a person. At the time of writing, most of it is discovery: the assistant recommends, and the shopper pays on the store's own site.

### Can ChatGPT buy products from my store?

At the time of writing, ChatGPT recommends products and OpenAI has said merchants use their own checkout. So the shopper is handed to your site to pay. Check OpenAI's current pages, because this has changed before.

### Do I need to change my Shopify store for AI shopping?

According to Shopify's March 2026 announcement, merchants are connected through Agentic Storefronts in the admin without extra apps. What remains is your side: accurate product data, complete policies and real reviews.

### Does structured data help AI assistants find my products?

Nobody outside the assistants can say how much. It is documented and used by Google, it removes ambiguity about price and stock, and it costs little, so I would do it.

Start with the 20 products that sell most and run them through the five checks. If you would rather talk it through first, a strategy session is listed on [the services page](/services).
