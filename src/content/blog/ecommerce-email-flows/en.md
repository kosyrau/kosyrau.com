---
title: "Email automation for a small online store: six flows that pay"
description: "Set up the six automated emails a small online store needs, time each one, measure revenue per flow and keep your messages out of the spam folder."
date: 2026-08-21
tags: [E-commerce, Marketing]
keywords: ["e-commerce email automation", "email flows for an online store", "abandoned cart email", "welcome email series", "win-back email", "email deliverability"]
cover: ./cover.webp
coverAlt: "Engraving of carrier pigeons leaving a rooftop pigeon loft above a quiet town"
---

A small store sends a newsletter when somebody finds the time, which is rarely. Automated flows send the right email when a customer does something, whether or not anybody is at the desk. This article covers the six flows worth setting up, what triggers each, what to send and when, and how to check that each one earns its place.

## How a flow differs from a campaign

A campaign is an email you write and send once to a list: a sale, a new collection, a holiday greeting.

A flow is a short series of emails that waits for an event. Somebody subscribes, leaves a cart or receives a parcel, and the email goes to that one person after a set delay. It works like the bell over a shop door: it rings when a customer walks in, not when the owner remembers to ring it.

Every flow has three parts. The trigger is the event that starts it. The delay is how long it waits. The exit rule is what stops it, usually a purchase. Most mistakes in email automation are missing exit rules: the customer buys, and the reminders keep coming.

Your store platform records the events and your email tool listens for them. Shopify and WooCommerce, which I compared in [my notes from working on both](/blog/shopify-vs-woocommerce), and the email tools that connect to them support flows of this kind. For most stores this is a setup job, not a development project.

Email marketing and content automation are part of my work on a Shopify store, [GreekLife.Store](/work/greeklife). The order below is the order I set flows up in.

## The six flows at a glance

The whole system fits in one table.

| Flow | Trigger | Emails | First email | Exit rule |
|---|---|---|---|---|
| Welcome | Joins the list, has not bought | 3 | At once | Places an order |
| Abandoned cart | Leaves a cart or checkout unpaid | 2-3 | After 1 hour | Places an order |
| Browse abandonment | Views a product, adds nothing | 1 | After 4-24 hours | Adds to cart or buys |
| Post-purchase | Order is paid | 2-3 | Same day | Refund or complaint |
| Review request | Parcel is delivered | 1-2 | 7-14 days after delivery | Leaves a review |
| Win-back | No order for a set time | 2 | At 1.5 times the usual gap | Places an order |

The delays are starting points, not laws. Change one at a time and watch the numbers described further down.

## Welcome and abandoned cart

The welcome flow goes to people who gave you their email address and have not bought yet. They are as interested as they will ever be, so the first email leaves at once. It delivers whatever the sign-up form promised and says in 2 or 3 lines what the store is and who it is for.

The second email, 2 or 3 days later, shows the products most people start with. The third, around day 6, answers the usual doubts: delivery, returns, sizing, what other customers say. If the person buys at any point, the flow stops.

![Engraving of a wall letter rack with six slots holding tied bundles of envelopes](./1.webp)

The abandoned cart flow goes to people who put something in the cart or reached the checkout, then left. It is the flow closest to money, because the person had already chosen.

Send the first email after about 1 hour: a plain reminder with a picture of the product and a link straight back to the cart. Send the second after 24 hours and answer the likely reason for stopping, often the delivery cost or a doubt about returns. A third, at 48 to 72 hours, is optional.

Keep discounts out of the first email. A store that answers every abandoned cart with 10% off teaches its regulars to abandon carts. If you offer anything, do it in the last email and only to first-time buyers.

## Browse abandonment and post-purchase

Browse abandonment goes to a known subscriber who looked at a product page and added nothing. The intent is weaker than a cart, so the flow is a single email, sent a few hours to a day later, with the product and 2 or 3 similar ones.

Cap it. Nobody should get more than one of these a week, and nobody who is already in the cart flow should get it at all. Written badly, this is the email that makes a shop feel like it follows people around.

![Engraving of a wicker basket of wrapped parcels left on a shop counter](./2.webp)

The post-purchase flow starts when the order is paid. It is separate from the receipt and the shipping notice, which your platform already sends.

The first email, on the same day, thanks the customer and says what happens next and when. The second arrives with the parcel and explains how to use or care for the product. Its job is to prevent support questions and returns. The third, 2 or 3 weeks later, suggests one related product.

## Review request and win-back

The review request leaves once the customer has had time to use the product: 7 to 14 days after delivery for most goods. One email, one reminder a week later, and one link that opens the review form directly.

Do not send it to anybody with an open complaint or refund. And do not pay for reviews or ask only the happy customers: the platforms have rules about that, covered in my article on [getting more Google reviews without breaking the rules](/blog/more-google-reviews).

The win-back flow goes to customers who have gone quiet. Set the trigger from your own data: find the usual gap between a customer's orders and multiply it by about 1.5. If people normally reorder every 60 days, the flow starts at day 90.

The first email shows what is new since they last bought. The second, a week or two later, can carry an offer, because here a discount costs less than losing the customer. If neither gets a click, stop sending marketing email to that address. A short list of people who want your emails is worth more than a long list that ignores them, and mailbox providers notice the difference.

## Deliverability basics

None of this pays if the emails land in spam. Mailbox providers decide that from two things: whether the message is proven to come from you, and how recipients react to your mail.

The proof is three records in your domain's settings. SPF lists the servers allowed to send email for your domain. DKIM adds a signature that shows the message came from your domain and was not changed on the way. DMARC tells the receiving server what to do when those checks fail. Your email tool gives you the exact records.

[Google's sender guidelines](https://support.google.com/a/answer/81126) require SPF or DKIM from every sender to personal Gmail accounts, and SPF, DKIM and DMARC from anyone who sends 5,000 or more messages a day. Above that volume, marketing messages must also support one-click unsubscribe. [Yahoo's sender requirements](https://senders.yahooinc.com/best-practices/) are close to identical and add that bulk senders must honour unsubscribes within 2 days.

A small store is far below 5,000 a day. Set up all three records anyway: it is a one-time job.

The reaction is measured as a spam rate: the share of delivered messages that recipients mark as spam. Google and Yahoo both ask senders to stay below 0.3%, and Google recommends staying below 0.1%, which is 1 complaint per 1,000 emails. Flows help here, because they go to people who have just done something.

![Engraving of a brass seal stamp and a stick of sealing wax beside a candle](./3.webp)

One legal note. Whether you may email somebody who left a cart but never subscribed depends on the country: the US, Canada and the EU have different consent rules. Check the current rules for the places your customers live, or ask a professional.

## Revenue per flow

The number to watch is revenue per recipient: the revenue from orders credited to a flow, divided by the number of people who entered it.

Beside it, keep the unsubscribe rate and the spam complaints for each flow. Leave the open rate out. Apple's [Mail Privacy Protection](https://www.apple.com/legal/privacy/data/en/mail-privacy-protection/) downloads the content of a message in the background whether or not the person reads it, so a recorded open no longer proves that anybody read the email.

Then look at how the credit is given. An email tool credits an order to a flow when the customer clicked, or sometimes only opened, an email within a set number of days before buying. Keep that window short and count clicks only.

The honest test is a holdout group. Keep a random 10% of people out of the flow and compare how many of them buy. The difference between the two groups is what the flow adds.

## An example with made-up numbers

A store takes 400 orders a month with an average order of $60. Here is one month of flows as the email tool reports it.

| Flow | People entered | Orders credited | Revenue | Revenue per recipient |
|---|---|---|---|---|
| Welcome | 500 | 20 | $1,200 | $2.40 |
| Abandoned cart | 300 | 24 | $1,440 | $4.80 |
| Browse abandonment | 800 | 8 | $480 | $0.60 |
| Post-purchase | 400 | 12 | $720 | $1.80 |
| Win-back | 200 | 4 | $240 | $1.20 |

That is 68 orders and 68 × $60 = $4,080 credited to email. The review request is missing from the table because it is measured in reviews, not revenue.

Now the holdout. Suppose it shows that 5% of people who abandon a cart come back and buy with no email at all, and the flow's own rate is 24 ÷ 300 = 8%. The flow adds 3 points: 300 × 0.03 = 9 orders, or $540, not $1,440.

It is still worth having, because the flow is written once and runs every day. But a plan built on $1,440 would be wrong by almost a factor of 3.

## Where AI helps and where it hurts

AI helps with the drafting. The six flows come to a dozen or so emails, which is a lot of writing for an owner. A model can draft subject lines, rewrite one email for different product categories, translate, and turn a pile of customer reviews into the list of doubts the welcome flow should answer.

![Engraving of an iron letter copying press with a screw handle and blank sheets](./4.webp)

It hurts when it is allowed to state facts. Ask a model for a post-purchase email and it may invent a delivery time, a care instruction or a return period that reads well and is wrong. Prices, stock, delivery dates and policies must come from the store's data as fields in the template, never from generated text.

It also hurts the voice. If every email comes out in the same smooth, cheerful tone, customers stop reading. My rule: AI drafts, a person edits and approves each template once, and nothing is generated at the moment of sending without a check.

## What the flows cannot do

Flows do not bring visitors. They work on the people who already came, so a store with little traffic gets little from them.

They need volume before the numbers mean anything. A flow that 20 people a month enter cannot be judged for a long time. Set it up and leave it alone.

They cannot fix the reason people leave. If carts are abandoned because the delivery cost appears at the last step, a reminder repeats the problem politely.

## A rule for where to start

Start with the three flows nearest the purchase: abandoned cart, welcome and post-purchase. Add the review request once orders are steady, win-back when you have enough history to know the usual reorder gap, and browse abandonment last.

If the store takes fewer than 100 orders a month, set up the first three with 1 or 2 emails each and stop there. If the setup costs money, apply the same test as for [any automation's payback](/blog/automation-payback): the cost divided by the monthly profit the flows add.

## Common questions

### How many emails should an abandoned cart flow have?

2 or 3. The first reminds, the second answers the likely doubt, and an optional third can carry an offer for first-time buyers.

### How long should I wait before sending an abandoned cart email?

About 1 hour for the first email: long enough that the person has really left, short enough that they still remember the product. Then 24 hours, then 48 to 72 hours.

### Do I need SPF, DKIM and DMARC for a small store?

Google and Yahoo require SPF or DKIM from every sender and all three from bulk senders. A small store should set up all three, because it is a one-time job.

Six flows, written once, cover the moments when a customer is most likely to listen. If you want help setting them up, the scope and fixed prices are on the [services page](/services).
