---
title: "Shopify or WooCommerce in 2026: notes from working on both"
description: "Compare Shopify and WooCommerce on cost, checkout, upkeep, marketing, AI shopping channels and migration, then choose with a short decision rule."
date: 2026-03-27
tags: [E-commerce, Tools]
keywords: ["Shopify vs WooCommerce", "Shopify or WooCommerce 2026", "WooCommerce vs Shopify cost", "best e-commerce platform for small business", "migrate WooCommerce to Shopify"]
cover: ./cover.webp
coverAlt: "Engraving of a street with a covered shopping arcade facing a free-standing shop under scaffolding"
---

I work on a Shopify store and on a WooCommerce store, so I see both platforms from the inside. This article compares them on the things that cost an owner money or sleep: total cost, speed of changes, checkout, upkeep, marketing, AI shopping channels and migration. It ends with a rule for choosing.

## Where these notes come from

The Shopify store is [GreekLife.Store](/work/greeklife). My work there is conversion optimisation, personalisation, bundles and upsells, email marketing and content automation.

The WooCommerce store is [Grumpy Dad Co.](/work/grumpy-dad-co) The scope there is Google Ads, conversion optimisation, analytics, a migration, technical support and site optimisation.

Read the two lists again, because they already hold the main finding. The WooCommerce list has "technical support" in it. The Shopify list does not.

I share no results from either store. These are notes on how the platforms behave, not case studies.

## A rented shop and an owned building

Shopify is a rented shop in a managed arcade. The landlord supplies the building, the locks, the electricity and the till. You pay every month, you decorate inside the rules, and you never think about the roof.

WooCommerce is your own building on your own plot. It is a free, open-source plugin that turns a WordPress site into a shop. You choose the hosting, you can knock down any wall, and the roof is yours to fix.

Almost every difference below follows from this one.

## Total cost

Shopify's cost has three parts: the plan, the payment fees and the apps.

At the time of writing, Shopify's [US price list](https://www.shopify.com/pricing) shows Basic at $39 a month ($29 a month if you pay for a year), Grow at $105 ($79) and Advanced at $399 ($299). Plus starts at $2,300 a month. Prices differ by country and change, so check the current list.

Payment fees are the larger part, and the same caveat about dates applies. With Shopify's own payment service, the Basic plan charges 2.9% plus 30 cents on a US online card payment. If you use an outside payment provider instead, Shopify adds its own fee on top of that provider's: 2% on Basic, 1% on Grow and 0.6% on Advanced.

WooCommerce's cost has four parts: hosting, extensions, payment fees and upkeep.

The plugin is free. WooCommerce's [own cost page](https://woocommerce.com/woocommerce-pricing/) puts hosting at $25 to $350 a month for most stores and paid extensions at $29 to $299 a year each, at the time of writing. Its payment service charges roughly 2.5% to 2.9% plus 30 cents per card payment, and WooCommerce adds no fee of its own if you choose another provider.

![Engraving of a leather drawstring purse beside a metal spike of paper receipts](./1.webp)

The fourth part is the one price lists leave out: somebody's hours for updates, backups and fixes. Either you pay a person, or you are the person.

| | Shopify | WooCommerce |
|---|---|---|
| Software | Monthly plan | Free plugin |
| Hosting and security | Included | You choose and pay |
| Add-ons | Apps, mostly monthly | Extensions, mostly yearly |
| Payment fees | Card rate, plus a Shopify fee with outside providers | Card rate of the provider you choose |
| Updates and fixes | Done by Shopify | Done by you or your developer |
| Code and data | On Shopify's servers, exportable | On your server |

For the cost of a site without a shop, see [What a small business website costs in 2026](/blog/website-cost-2026).

## Speed of changes

On Shopify, ordinary changes are fast. A new section on the home page, a bundle, a discount rule or an email flow is usually a setting or an app, done the same day and without a developer.

The speed ends where the platform's rules begin. When you want something the theme, the apps and the settings do not offer, the answer is custom development or "not possible".

On WooCommerce, nothing is impossible and nothing is free. Any page, field or rule can be changed in code. Each change needs someone who can write it, test it against the other plugins and keep it working through updates.

So Shopify is faster for the hundred common changes, and WooCommerce is the only option for the unusual one.

## Checkout

Shopify's checkout is hosted by Shopify and looks much the same in every store. That sameness is a feature: it is fast, it is maintained for you, and shoppers have seen it before. The limit is customisation. Shopify's developer documentation says that [checkout extensions for the information, shipping and payment steps](https://shopify.dev/docs/api/checkout-ui-extensions) are available only on the Plus plan.

WooCommerce's checkout is a page on your own site. You can add, remove or reorder any field and connect any payment provider that has an extension. You also own every problem on it. A plugin conflict on the checkout page is your lost sale, and nobody else is watching.

![Engraving of a shop counter with brass scales and a parcel tied with string](./2.webp)

My rule here: if your checkout is standard (cart, address, delivery, payment), take the one that is maintained for you. If your product needs an unusual checkout, such as custom measurements, quotes, deposits or mixed delivery rules, WooCommerce gives you the room.

## Apps and plugins

Both platforms grow by add-ons, and both can be spoiled by too many.

A Shopify app mostly runs on its maker's servers and connects to your store. It installs in minutes and is usually billed monthly. The risk is the bill: 6 apps at a modest price each become a second plan fee. Apps also add scripts to your pages, and enough of them slow a store down.

A WooCommerce plugin runs inside your own site. Many are free, and paid ones are usually licensed by the year. The risk is conflict: two plugins that both alter the cart, or one that has not been updated for the current version of WordPress.

On either platform I keep the list short and remove what is not earning its place.

## Hosting and upkeep

Shopify includes hosting, security and updates in the plan. There is no server to choose and no software to update.

With WooCommerce you run a stack: the server, PHP (the language WordPress is written in), WordPress itself, WooCommerce, the theme and every plugin. Each has updates, and updates sometimes break things. You need backups, a way to test changes before they go live, and someone who gets the message when the site is down.

![Engraving of an open carpenter's toolbox with a plane, chisels and a wooden mallet](./3.webp)

This is manageable, and for a developer it is routine. But it is a standing job, and a store owner should decide in advance who holds it.

## Marketing and AI shopping channels

For ordinary marketing the two are close. Both connect to Google Ads and Meta Ads, both send product feeds, and both work with the main email tools. Shopify's connections are quicker to set up. WooCommerce gives more control over what is tracked and how, because the code is yours.

The newer question is selling through AI assistants: a shopper asks a chat assistant for a product, and the assistant finds, compares and sometimes buys. The assistant is a kind of [AI agent](/blog/ai-agents-for-small-business), and it needs your catalogue in a form it can read.

Shopify has built this into the platform. In December 2025 it announced [Agentic Storefronts](https://www.shopify.com/news/winter-26-edition-agentic-storefronts), which lets merchants switch AI platforms on or off as sales channels from the admin.

WooCommerce's route goes through partners and extensions. In the same month it said that [Stripe's Agentic Commerce Suite](https://woocommerce.com/posts/stripe-agentic-commerce-suite-for-woocommerce/) would support WooCommerce through the official Stripe extension, with a waiting list at the time of the announcement.

This area changes month by month, and the rules of each AI channel are set by its owner, not by your platform. I would not choose a platform for it today. I would note that Shopify ships such channels as a setting, and WooCommerce as a project.

## Migration pain

Moving a store is possible in both directions, and it always costs more than the quote for moving the data.

Products, customers and past orders move well, by file export or with a migration tool. The rest is rebuilt by hand: the theme, the add-ons and their settings, the email flows, the tracking, the tax and shipping rules.

Addresses change too. Shopify's [migration guide](https://help.shopify.com/en/manual/migrating-to-shopify) warns that its link structure is likely to differ from your old platform's and tells you to set up redirects in advance. A redirect sends a visitor, and Google, from the old address to the new one. Miss them and you lose the search traffic those pages earned.

![Engraving of a horse-drawn removal wagon loaded with crates, chairs and a wardrobe](./4.webp)

Customer accounts are the other sore point. Passwords are stored scrambled, so as a rule they do not travel between platforms, and customers have to set new ones. Plan the email that explains it.

## An example with made-up numbers

Take a store that sells $30,000 a month in 500 orders, all paid by US cards, and compare one year on each platform.

**Shopify, Basic plan paid yearly**

- Plan: $29 × 12 = $348.
- Card fees at 2.9% plus 30 cents: $30,000 × 0.029 = $870, plus 500 × $0.30 = $150. That is $1,020 a month, or $12,240 a year.
- Apps: say 5 apps at an average of $25 a month. $125 × 12 = $1,500.
- Total: $348 + $12,240 + $1,500 = $14,088.

**WooCommerce**

- Hosting: say $60 a month, or $720 a year.
- Extensions: say 6 at $99 a year, or $594.
- Card fees at the same 2.9% plus 30 cents: $12,240.
- Upkeep: say 3 hours a month at $60 an hour. $180 × 12 = $2,160.
- Total: $720 + $594 + $12,240 + $2,160 = $15,714.

The difference is $1,626 a year on sales of $360,000, less than half of 1%. Card fees are 87% of the Shopify total and 78% of the WooCommerce one.

Two things move the result. If the same store could not use Shopify's own payment service, the 2% fee on Basic would add $30,000 × 0.02 × 12 = $7,200 a year, and WooCommerce would win clearly. If the WooCommerce store needed 10 hours of upkeep a month instead of 3, that line would be $7,200, and Shopify would win by a similar margin.

For a store this size, the platform fee is not the decision. Payment terms and upkeep hours are.

## What this comparison leaves out

It covers two platforms out of many, and a small or mid-sized store selling physical products online. Wholesale, subscriptions, point of sale and several storefronts each change the picture.

Payment services are not available in every country or for every product category. Check that before anything else, because it can settle the question by itself.

Taxes and consumer rules differ by country. Neither platform makes those decisions for you, so check the current rules or ask an accountant.

My notes come from the stores I work on. They are one operator's view, not a survey.

## The decision rule

Choose Shopify if nobody on your team wants to own a server, your checkout is standard, and you would rather pay a monthly fee than a developer.

Choose WooCommerce if your site is already on WordPress and content brings your traffic, your product or checkout does not fit the standard mould, and you have a named person for upkeep.

Do not migrate a store that works for a saving of a few hundred dollars a year. Migrate when the current platform blocks something that costs you money every month, and that sum is larger than the cost of the move. The arithmetic is the same as in [How to calculate the payback of automation](/blog/automation-payback).

If you are starting from zero with no strong reason either way, start on Shopify. You will be selling sooner, and the question of owning the building can wait until you know what you need from it.

## Common questions

### Is WooCommerce really free?

The plugin is free and open source. Running a store on it is not: you pay for hosting, usually for several extensions, for payment processing and for the time of whoever keeps it updated. Budget for all four before comparing it with a Shopify plan.

### Which is cheaper for a small store, Shopify or WooCommerce?

For most small stores the totals are close, because card fees dominate both. Shopify becomes more expensive when you need many paid apps or an outside payment provider. WooCommerce becomes more expensive when upkeep takes more hours than planned.

### Can I move from WooCommerce to Shopify without losing my Google rankings?

You can keep most of them if every old address is redirected to its new one and the page content stays the same. Rankings can still move for a while after the switch. Real losses usually come from missing redirects, so list every address before the move.

## The next step

If you are weighing a platform or a move, put your own numbers into the sum above first. A second opinion on them is what the 60-minute strategy session on the [services page](/services) is for.
