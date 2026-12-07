---
title: "Meta Ads tracking in 2026: Pixel, Conversions API, clean setup"
description: "How the Meta Pixel and the Conversions API work together, a clean event plan for a store or a lead site, and how to audit a messy setup."
date: 2026-07-05
tags: [Marketing, Tools]
keywords: ["Meta Conversions API", "Meta Pixel setup", "Facebook Ads tracking", "event deduplication", "event match quality", "Meta Ads conversion tracking"]
cover: ./cover.webp
coverAlt: "Engraving of a mail coach on a road beside a barge on a canal"
---

Meta's ad system decides who sees your ads from the conversions it is told about. If it hears about 7 sales out of 10, or about the same sale twice, it optimises towards the wrong picture. This article explains how tracking loses and duplicates events, how the Pixel and the Conversions API fix that together, and how to audit your own setup in about an hour.

## Why the browser alone loses conversions

The Meta Pixel is a small script on your site. When a visitor does something that matters, such as viewing a product or paying, the script sends a message called an event from the visitor's browser to Meta.

Everything in that sentence depends on the browser cooperating. An ad blocker can stop the script from loading. A browser's privacy settings can limit the cookies the script relies on. A visitor can close the tab before the confirmation page has loaded.

A visitor can also decline tracking in your consent banner. In that case the event should not be sent at all, and that loss is the system working as intended.

Meta's own [Conversions API documentation](https://developers.facebook.com/docs/marketing-api/conversions-api/best-practices) says the Pixel may lose events to network problems and page loading errors. The effect on advertising is direct. A sale Meta never hears about cannot be credited to an ad, and the system learns from an incomplete picture.

I run Google Ads and Meta Ads for client businesses, [EdStone Inc.](/work/edstone-inc) among them, and I would check the tracking before touching a single campaign.

## How the Pixel and the Conversions API work together

The Conversions API is a second route for the same events. Your server, meaning your shop platform or your CRM and not the visitor's browser, sends the event straight to Meta. No ad blocker sits on that route.

Meta recommends using both, with the Pixel and the Conversions API sending the same events. It calls this a redundant setup.

![Engraving of a leaking wooden bucket with water streaming between its staves](./1.webp)

Think of 2 couriers carrying copies of the same letter by different roads. If one is held up, the other still arrives. If both arrive, the recipient has to recognise the 2 copies as one letter, or the order is entered twice.

That recognition is called deduplication. According to [Meta's documentation](https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events), 2 events count as one when they carry the same event name and the same event ID and arrive within 48 hours of each other. The ID is any unique reference you generate, such as the order number, sent by both the browser and the server.

If the IDs differ, or one side sends none, Meta counts 2 purchases where there was 1. That single detail is the first thing to check when purchase counts look too good.

## Event match quality

An event is useful to Meta only if it can be tied to a person on its platforms. To make that link, each event carries customer information: an email address, a phone number, the browser's IP address and 2 Meta cookies that identify the browser and the ad click.

Personal details such as email and phone are hashed before they are sent, which means scrambled into a code that cannot be read back. Meta's [parameter reference](https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/customer-information-parameters) lists which fields must be hashed and which must not.

Events Manager is the place in Meta's business tools where your events are listed. It gives each event a score out of 10 called event match quality, which shows how well the customer information you send can be matched to an account.

![Engraving of a leather travelling trunk with a blank label tied to its handle](./2.webp)

A purchase or a lead normally comes with an email address, so it should score higher than a page view, where you know almost nothing about the visitor. Raise the score by sending what you legitimately have, with the visitor's consent. Do not chase a 10 by collecting data you have no reason to hold.

## A clean event plan

Meta publishes a [list of standard events](https://developers.facebook.com/docs/meta-pixel/reference) with fixed names. Use the names as they are, and send only the few events that describe your funnel.

| Site | Event | When it fires | Should carry |
|---|---|---|---|
| Store | ViewContent | A product page is viewed | Product ID |
| Store | AddToCart | A product is added to the cart | Product ID, value, currency |
| Store | InitiateCheckout | Checkout starts | Value, currency |
| Store | Purchase | The order is paid, once | Value, currency, order number as event ID |
| Lead site | Lead | A form is successfully submitted | Event ID, email or phone |
| Lead site | Contact | A call or chat is started | Event ID |
| Lead site | Schedule | An appointment is booked | Event ID |

Three rules keep the plan clean.

1. One Pixel per business. Events Manager also calls it a dataset.
2. One source per event. If the shop platform's Meta integration sends Purchase, no theme code and no tag manager may send it too.
3. Each event fires once, at the moment the thing really happened: Purchase on a paid order, Lead on a successful submission, not on a button click.

On a common platform you rarely need custom code. Shopify, for example, has a [data-sharing setting](https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/meta-data-sharing) with 3 levels: Standard uses the Pixel only, while Enhanced and Maximum add the Conversions API. If you run WooCommerce or another platform, look for its official Meta integration before adding anything by hand. How the 2 platforms differ more broadly is in [Shopify or WooCommerce](/blog/shopify-vs-woocommerce).

Decide once what value means and keep it identical on both routes. I would send the order total before shipping and tax, in the store's currency, as a decimal number.

For lead generation there is one more step. If you collect leads with Meta's own instant forms, Meta accepts later events from your CRM through the same API, such as a lead becoming qualified. Campaigns can then aim at lead quality instead of form fills. The setup is in Meta's [Conversions API for CRM guide](https://developers.facebook.com/docs/marketing-api/conversions-api/conversion-leads-integration), and what should happen to a lead after the form is in [the path of a lead](/blog/lead-path-click-to-crm).

## The common mess and an audit for it

These are the faults to look for.

- **Two Pixels on one site.** An old one in the theme and a new one from an app, each receiving part of the data.
- **Double-fired events.** The same Purchase sent by the platform integration and by a tag manager, with no shared event ID.
- **Events on the wrong trigger.** Lead on a button click, so every failed submission counts. Purchase on every reload of the thank-you page.
- **Wrong values.** Cents sent as dollars, tax and shipping included on one route and not on the other, or the currency missing.
- **Server events without customer information.** They arrive, match nobody and help nothing.

None of these shows up as an error. The numbers simply look better or worse than the truth.

![Engraving of a board of small servants' bells with tangled wires beneath](./3.webp)

The audit takes about an hour. Finding the faults needs no developer, though removing some of them might.

1. Open the site with Meta's browser extension for checking the Pixel, known for years as the Meta Pixel Helper. Note how many Pixel IDs load and which events fire at each step.
2. In Events Manager, open the test events tool, place a test order or send a test form, and watch what arrives. Each event should come from both the browser and the server, and be shown as deduplicated.
3. For each event, check the share that arrives by each route and the event match quality.
4. Compare the Purchase count and value in Events Manager with the orders in your shop system for the same period. Do the same for Lead against the CRM.
5. Write down every place that sends events: platform integration, theme code, tag manager, plugins. Remove all but one per event.
6. Repeat the test order after every change, and keep a dated note of what you removed.

## An example with made-up numbers

Take a made-up candle shop. In June its shop system recorded 200 orders worth $12,000, an average of $60.

With the Pixel alone, Events Manager shows 148 purchases. 148 ÷ 200 = 74%, so 52 orders, or 26%, never reached Meta.

The owner switches on the Conversions API, but an old tag keeps sending Purchase without an event ID. Now the server reports all 200 and the browser 148, and nothing is deduplicated: 200 + 148 = 348 purchases, 174% of the truth. Reported revenue is 348 × $60 = $20,880 against a real $12,000.

After the old tag is removed and both routes send the order number as the event ID, Events Manager shows 200 purchases and $12,000.

![Engraving of a wooden tally stick split into two halves with matching notches](./4.webp)

A later month brings a different fault. The count is right at 200, but revenue reads $1,200,000. The value is being sent in cents, 6,000 instead of 60, and 200 × 6,000 = 1,200,000.

One division caught the first 2 faults: purchases in Events Manager ÷ orders in the shop system. I would accept anything between 0.95 and 1.05 and investigate the rest. The same division on revenue caught the third.

A lead site has the same test. If Events Manager shows 131 Lead events and the CRM holds 80 new leads, the ratio is 131 ÷ 80 = 1.64, and the first suspect is an event fired on the button click.

## What tracking cannot do

A clean setup reports what happened. It does not decide which ad deserves the credit: that is attribution, and Meta's figures there are partly estimates. Expect them to differ from your shop system and from your web analytics. The Google side of the same problem is in [Google Ads for local services](/blog/google-ads-local-services).

It does not override consent. Privacy law decides what you may collect and send, and in many places that means asking the visitor first, for server events as much as for the Pixel. Where visitors decline, your counts will sit below your orders, and that is correct. Check the current rules for your market or ask a professional.

It does not make a weak offer sell. Tracking tells the system who bought. It cannot make more people want to.

And it needs upkeep. A theme update, a new checkout app or a changed thank-you page can break an event without any warning, so repeat step 4 of the audit every month.

## A decision rule

If you spend on Meta Ads at all, set up both routes with deduplication before you raise the budget. On a mainstream shop platform this is a setting, not a project.

If the ratio of reported purchases to real orders is outside 0.95 to 1.05 for reasons consent does not explain, stop adjusting campaigns and fix tracking first. Decisions made on wrong numbers have to be made again.

If you get a handful of leads a month, keep the plan to one event, Lead, fired once on a real submission. More events will not help a system that has so little to learn from.

## Common questions

### Do I need the Conversions API if I already have the Pixel?

Yes, if the ads matter to you. The Pixel alone misses events that the browser blocks or drops, and Meta itself recommends running both. The server route fills the gaps, and deduplication keeps the count honest.

### What is a good event match quality score?

Higher is better, and the score is out of 10. Events where you know the customer's email, such as Purchase and Lead, should score well above page views. Compare each event with itself over time instead of chasing one target.

### Why does Meta report more purchases than my store?

Usually because the same purchase arrives twice without a shared event ID, or because Purchase fires again when the confirmation page is reloaded. Check for a second Pixel and for a tag that duplicates the platform integration.

### Is the Conversions API allowed under GDPR?

The route does not change the rules: personal data sent from a server needs the same legal basis as data sent from a browser. In practice that usually means respecting the visitor's consent choice on both routes. This is a legal question, so confirm it with someone qualified in your market.

Tracking is one link in a longer chain from the ad to the sale. Joining that whole chain, from the site and the ads to analytics and the CRM, is what the [Growth System](/services) covers.
