---
title: "PayPal, Stripe or Paddle: taking payments for a small product"
description: "Choose between PayPal, Stripe and Paddle by who handles sales tax, what each sale costs, what you are allowed to sell and how disputes are handled."
date: 2026-09-28
tags: [Tools, SaaS]
keywords: ["PayPal vs Stripe", "Stripe vs Paddle", "merchant of record", "payment provider for SaaS", "payment processing fees", "sales tax for software"]
cover: ./cover.webp
coverAlt: "Engraving of a customs house on a stone quay beside a moored sailing ship"
---

Choosing a payment provider looks like a fee comparison, and the fees turn out to be the smaller part. The bigger part is who becomes the legal seller, because that decides who registers for sales tax and VAT in other countries. This article gives you the two models, the published fees of three well-known providers, a worked example and a decision table.

## Two kinds of provider

A payment processor moves money. Your company sells the product, the processor charges the card and pays you out, minus a fee. You are the seller on the receipt, and every duty of a seller stays with you: tax, invoices, refunds and disputes.

A merchant of record is a reseller. Legally, it buys your product and sells it to the customer in the same second. Its name stands on the receipt, it collects the tax, files it and pays it, and it answers the bank when a buyer disputes the charge.

A plain analogy helps here. A processor is a card terminal on your own counter. A merchant of record is a department store that puts your product on its shelf, rings it up on its own till and sends you the proceeds.

Stripe and PayPal are processors at heart. Paddle is a merchant of record. The line has blurred a little: Stripe also offers a merchant of record option, called Managed Payments, for [digital products that pass its eligibility rules](https://docs.stripe.com/payments/managed-payments/eligibility).

## The tax question behind the choice

Tax on digital products follows the buyer. If you sell software or a subscription to a consumer in another country, that country may want its tax, at its rate, even though you have no office there.

The European Union is the clearest case. For digital services sold to consumers, VAT is due in the customer's country, and a business outside the EU gets no minimum threshold. The EU's [One Stop Shop](https://vat-one-stop-shop.ec.europa.eu/one-stop-shop_en) softens this: you register in one member state and file one quarterly return that covers all of them.

The United States works state by state, and each state sets its own rules for when a remote seller has to register. Other countries have their own versions.

![Engraving of an open brass cash till with coins in its drawer and a small bell](./1.webp)

With a processor, all of this is your job. The processor may sell you a tool that works out the right tax at checkout, but registering and filing stay with you. With a merchant of record, the provider is the seller, so the registrations and the returns are its job. That work is what the higher fee pays for.

I am not a tax adviser, and these rules change. Before you decide, ask an accountant which registrations your product and your customers would trigger.

## What each one charges

These are the published US rates at the time of writing. Rates differ by country, so open the pricing page for the country where your business is registered.

| | Stripe | PayPal | Paddle |
|---|---|---|---|
| Model | Processor | Processor | Merchant of record |
| Fee per sale | 2.9% + 30¢ for domestic cards | 3.49% + $0.49 for PayPal Checkout, 2.99% + $0.49 for standard card payments | 5% + 50¢ |
| International sale | +1.5% for international cards, +1% if the currency is converted | +1.5% for international transactions | No surcharge on the pricing page |
| Sales tax and VAT | Yours. Stripe Tax calculates it, from 0.5% per transaction | Yours | Collected, filed and paid by Paddle |
| Subscriptions | Stripe Billing, 0.7% of billing volume | Available | Included |
| Disputes | $15 per dispute | $20 per card chargeback, $15 per dispute raised through a PayPal account | Handled by Paddle |

The numbers come from [Stripe's pricing page](https://stripe.com/pricing), [PayPal's merchant fees](https://www.paypal.com/us/business/paypal-business-fees) and [Paddle's pricing page](https://www.paddle.com/pricing). Stripe's Managed Payments costs 3.5% per successful transaction on top of the normal payment fee.

Two things in this table matter more than the headline percentage.

The first is the fixed part. On a $5 sale, Stripe's fee is 2.9% of $5 plus 30¢, which is about 45¢, or 9% of the price. PayPal Checkout comes to about 66¢, or 13%, and Paddle to 75¢, or 15%.

Paddle's pricing page invites sellers of products under $10 to ask for separate pricing. Cheap products are sensitive to the fixed part, expensive ones to the percentage.

The second is what you have to add. A processor's headline rate covers the card payment alone, and subscriptions, tax calculation and foreign cards each add a line.

## Countries, payouts and currencies

Each provider keeps two lists of countries. One is where your customers can pay from, and for all three it covers most of the world. The other is where a business can open an account, and it is shorter and different for each provider. Check that second list before you compare anything else.

Payouts differ in rhythm. A processor usually sends money to your bank on a rolling schedule a few days after each sale. A merchant of record pays you as a supplier, on its own schedule, which can be less frequent.

![Engraving of a turnpike toll gate with a barrier across a road and a keeper's hut](./2.webp)

Currency is the quiet cost. If a buyer pays in euros and your account settles in dollars, someone converts the money and takes a margin. Count that margin as a cost of selling abroad.

## Subscriptions and the checkout

A subscription is more than a repeated charge. Cards expire and fail, customers upgrade halfway through a month, and somebody has to retry the failed payments and send the reminders. That retry process is called dunning. All three providers can run subscriptions, and they differ in how much of it you assemble yourself.

The checkout is the part your customer sees. PayPal's strength is the button people already know: a buyer with a PayPal account pays without typing a card number. Stripe's strength is control, since the payment form can sit inside your own page and match it. With a merchant of record, the checkout and the receipt carry the provider's name next to yours, and the provider answers billing questions from buyers.

There is one limit that settles the choice for many small businesses. Merchants of record are built for software and digital goods. Paddle's [acceptable use policy](https://www.paddle.com/help/start/intro-to-paddle/what-am-i-not-allowed-to-sell-on-paddle) rules out physical products and human services such as consulting, and Stripe's Managed Payments likewise requires a fully automated digital product. If you sell a service, you need a processor.

## Disputes and held funds

A chargeback is a refund forced by the buyer's bank. The buyer tells the bank the charge was wrong, the bank takes the money back, and you get a short window to prove the sale was genuine. You pay a fee for each one, and too many of them put the whole account at risk.

With a processor, you fight the dispute yourself: you upload the proof of delivery, the logs and the emails. With a merchant of record, the provider is the seller, so it handles the dispute.

Every provider also reviews accounts for risk, and a review can pause payouts while it runs. Describe the product plainly when you sign up, publish a refund policy and answer disputes quickly.

## An example with made-up numbers

Take a US company that sells an app for $30 a month and makes 300 sales a month, $9,000 in total. To keep the arithmetic short, every buyer pays with a domestic card.

- **Stripe as a processor**, with Billing and Stripe Tax: 2.9% + 0.7% + 0.5% is 4.1%. 4.1% of $30 is $1.23, plus 30¢ makes $1.53 per sale. 300 × $1.53 = $459 a month.
- **PayPal Checkout**: 3.49% of $30 is $1.05, plus 49¢ makes $1.54 per sale. 300 × $1.54 = $462 a month, before any tax tool.
- **Paddle**: 5% of $30 is $1.50, plus 50¢ makes $2.00 per sale. 300 × $2.00 = $600 a month.

The gap between Stripe and Paddle is $600 − $459 = $141 a month, or $1,692 a year. That is the price of handing over the tax registrations, the returns and the disputes.

![Engraving of an iron strongbox with riveted bands, a padlock and a large key](./3.webp)

Now change one assumption. Say 120 of the 300 buyers pay with foreign cards in another currency. Stripe adds 1.5% and 1%, so 2.5% of $30, which is 75¢ on each of those sales.

120 × $0.75 = $90, and the Stripe total rises to $549. The gap shrinks to $51 a month.

So the comparison is rarely 2.9% against 5%. In this example it is $549 against $600, and for the $51 you get somebody else filing your VAT. If all 300 buyers lived in your own country, where you already file tax, the same $141 would buy you very little.

## What the comparison leaves out

Prices change, and they differ by country and by volume. Treat every figure above as a snapshot and read the live pricing pages before you commit.

The example ignores refunds, failed payments and the cost of building the integration, which for a small product can exceed a year of fee differences. I wrote about that side of the sum in [build or buy](/blog/build-or-buy-software).

A merchant of record does not take over your own bookkeeping. You still report your income and pay your own company's taxes. What it removes is the sales tax and VAT owed on each sale to the buyer's country.

Switching later is possible and never free. Active subscriptions are tied to the cards stored with one provider, and moving them is a project of its own. Choose with the next two or three years in mind.

## A decision table

| Your situation | A reasonable first choice | Why |
|---|---|---|
| A service or consulting package | PayPal or Stripe | Merchants of record do not sell human services |
| Physical goods | PayPal or Stripe, usually through your shop platform | The same limit applies to physical products |
| A digital product with buyers mostly in your own country | Stripe or PayPal | You already file tax at home, so the lower fee wins |
| Software or a subscription sold to consumers in many countries | Paddle, or Stripe with Managed Payments | The registrations and returns move to the provider |
| A product priced under $10 | The lowest fixed fee you can get | The fixed part decides the margin |
| Buyers who expect a familiar button | PayPal, alone or next to cards | A button they already trust removes a doubt at the last step |

If two rows fit you, let the tax row win. A fee difference costs you a known amount each month. An unfiled tax return costs an unknown amount later.

![Engraving of a mail coach with four horses carrying trunks along a country road](./4.webp)

For a subscription product, settle the price before the provider. I covered that in [pricing a SaaS when AI is the biggest cost](/blog/saas-pricing-with-ai-costs), and the payment fee is one more line in the same calculation.

## How I take payments myself

The fixed-price services on this site can be bought online with PayPal. A buyer of a service wants to pay and get a receipt, and a PayPal button does that. The payment also creates a lead in the site's own CRM.

[Dotwatt](/work/dotwatt), my macOS app, is a different kind of product: software with its own licensing, updates and payments. That is the general pattern. A service needs a way to get paid, while a software product needs payments wired into what the customer receives.

My rule for a first version is one provider and one price. In a [first version built in weeks](/blog/mvp-in-twelve-weeks), a second payment method is one of the first things I would cut.

## Common questions

### Is Stripe cheaper than PayPal?

For a plain US card payment, Stripe's published rate is lower: 2.9% + 30¢ against 3.49% + $0.49 for PayPal Checkout, at the time of writing. Once you add subscriptions, tax calculation and foreign cards on the Stripe side, the two come close.

### What is a merchant of record?

It is the company that legally sells to the customer. It appears on the receipt, charges and pays the sales tax or VAT, and handles refunds and chargebacks. You supply the product and receive the proceeds minus its fee.

### Do I need to charge VAT on a digital product?

Often, yes, when you sell to consumers in a country that taxes digital services, and the EU is one of them. The exact duty depends on where you and your buyers are and how much you sell. Ask an accountant, or use a merchant of record that takes the duty over.

### Can I offer PayPal and cards at the same time?

Yes, many checkouts show a card form and a PayPal button side by side. Start with the method most of your buyers prefer and add the second when its absence costs you sales.

If payments are one piece of a product you are about to build, the [services page](/services) shows what a build includes and what it costs.
