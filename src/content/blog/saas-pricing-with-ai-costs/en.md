---
title: "Pricing a SaaS when AI is the biggest cost"
description: "Work out what one user costs you in AI calls per month, choose between seats, usage, credits and tiers, and set limits that protect your margin."
date: 2026-07-21
tags: [SaaS, Pricing]
keywords: ["AI SaaS pricing", "usage-based pricing", "credit-based pricing", "LLM cost per user", "SaaS pricing strategy", "AI feature margins"]
cover: ./cover.webp
coverAlt: "Engraving of a toll house beside a country road with a traveller waiting at the gate"
---

Classic software costs almost nothing to serve to one more user, so a flat monthly price works. A product built on AI models pays for every request, and one keen customer can cost more than they pay. This article shows how to work out the cost per user, choose a pricing model and set limits before the first large invoice from the model vendor arrives.

I build AI SaaS products of my own: [Accountant AI](/work/accountant-ai), [КадроВед AI](/work/kadroved), which is an HR assistant, and [SubmitPilot](/work/submitpilot). The method below is how I work the question through.

## Why flat pricing breaks

A flat plan is a bet that all customers cost about the same to serve. With classic software the bet is safe. A customer who logs in 50 times a day uses a little more server time than one who logs in twice, and the difference is too small to see.

With AI the difference shows on the bill. Each question, each generated document and each processed file is a paid call to a model. A customer who uses the product 10 times more costs about 10 times more.

Usage is rarely even, either. Expect a small group of heavy users to produce a large part of the requests, and check the real split in your own logs. Under a flat price, the customers who like the product most are the ones you lose money on.

## Cost per user per month

Start with the unit the vendors charge in. A token is a piece of a word: by OpenAI's rule of thumb, [one token is about three quarters of an English word](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them). The model reads tokens, which is the input: your instructions, the customer's question, any documents you attach. Then it writes tokens, which is the output.

The price lists of [OpenAI](https://developers.openai.com/api/docs/pricing), [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) and [Google](https://ai.google.dev/gemini-api/docs/pricing) are built the same way: a price per million input tokens and a higher price per million output tokens, different for each model. At the time of writing, output costs several times more than input on all three, and the largest models cost many times more than the smallest. Check the current lists, because they change.

The cost of one action in your product is then:

cost per action = (input tokens × input price + output tokens × output price) ÷ 1,000,000

Three things make the real figure higher than the first estimate:

- **Hidden input.** The instructions you send with every request, the passages you look up and attach, the conversation history. In a chat, each new message resends the earlier ones.
- **Several calls per action.** One "Generate report" button can mean 5 calls behind it.
- **Retries and failures.** A call that times out or returns something unusable is still paid for.

So do not estimate from the prompt you wrote. Log the tokens of every real call from the first day, with the customer and the action attached, and read the numbers from the log.

![Engraving of a heap of coal on an iron platform scale with a sliding weight](./1.webp)

Then take two figures per month. The first is the typical customer, the one in the middle of the list. The second is the heavy customer, the one who uses more than 95 out of 100 others. An average alone hides the very customers who break the plan.

## Four pricing models

| Model | How it works | Fits when | Main risk |
|---|---|---|---|
| Seats | A fixed price per user per month | Usage per user is low and even | Heavy users cost more than they pay |
| Usage | The customer pays per document, answer or task | Volumes differ a lot between customers | The bill is hard to predict, so buyers hesitate |
| Credits | The customer buys a pack; each action spends some | Actions differ a lot in cost | Credits need explaining, and unused ones cause disputes |
| Tiers with limits | A fixed price includes a set amount; more costs extra | Most business products | The limit must come from real data |

Seats are the easiest to sell, because a buyer can multiply two numbers and get a budget. They survive only while the AI cost per seat is small next to the price.

Pure usage pricing is the most honest about cost and the hardest to buy. The person who approves a tool wants to know what it will cost next month.

Credits put one currency between your costs and the customer's actions. That helps when a short answer and a 40-page analysis live in the same product. It also lets you change what an action costs without rewriting the plans.

![Engraving of a roll of paper tickets beside a conductor's steel ticket punch](./2.webp)

Tiers with limits are where I would start for most business products: a known monthly price, a clear amount included, and a published price for more. It reads like a phone plan, and everyone already knows how to read one.

Whichever model you pick, sell in units the customer recognises: documents, answers, reports. Tokens are your cost unit, and nobody outside your team should have to think in them.

## Margin rules

Cost sets the floor of a price. Value sets the price itself. If the product saves a customer 20 hours a month, price against those hours, and use the cost only to check that no plan can lose money.

My working rules for that check:

1. For the typical customer on a plan, the AI cost stays under 25% of the plan price.
2. For a customer who uses everything the plan includes, it stays under 50%.
3. No customer can cost more than they pay. Every plan has a limit, or a metered price above it.
4. The free trial has a cap in units. It is never "unlimited for 14 days".

The percentages are my rules of thumb, and no industry standard stands behind them. The room they leave is for everything else a product costs: hosting, support, payment fees, and the month when a prompt grows heavier than planned. I went through those lines in [the real cost of AI automation](/blog/ai-automation-costs).

Before you raise a price, look at the cost side. Send easy requests to a smaller model. Shorten what you attach to each call. Use the vendors' discounts for work that can wait: at the time of writing, OpenAI, Anthropic and Google each list batch processing at half price, and repeated input read from a cache at a fraction of the normal rate.

## Limits, fair use and the usage meter

A limit protects the margin only if the product knows what to do when a customer reaches it. Decide that before launch, and write it on the pricing page.

There are three honest options. The first is a hard stop until the next period, with a button to buy more. The second is paid overage at a published price per unit. The third is a soft landing: the product keeps working on a smaller, cheaper model, or more slowly, until the period resets.

What does not work is a vague "fair use" line with no number behind it. The customer cannot plan around it, and you end up enforcing it by email.

Add a second, technical limit: a cap on requests per minute for each account. It has nothing to do with pricing. It stops a script, a bug or a stolen login from spending a month of budget in an hour.

![Engraving of a thick candle marked with rings, burned halfway down in a brass holder](./3.webp)

Then show customers where they stand:

- a meter in the dashboard: used and included, in the plan's own units;
- a warning by email and inside the product at 80% and at 100%;
- a usage log with the date, the action and the units spent;
- the reset date and the price of more, right next to the meter.

A visible meter turns the limit from a surprise into a decision the customer makes in advance. It should also mean fewer support messages that begin with "why did it stop".

## An example with made-up numbers

Take a document assistant for small firms. The prices here are invented for easy arithmetic and are not any vendor's price list.

One answer sends 6,000 input tokens (instructions, attached passages, the question) and returns 500 output tokens. The model costs $3 per million input tokens and $15 per million output tokens.

- Input: 6,000 × $3 ÷ 1,000,000 = $0.018
- Output: 500 × $15 ÷ 1,000,000 = $0.0075
- One answer: $0.0255. With 15% added for retries, $0.0293. Call it $0.03.

The log shows that a typical user asks 200 questions a month and a heavy user asks 1,500. Out of 100 users, 95 are typical and 5 are heavy.

- Typical user: 200 × $0.03 = $6 a month.
- Heavy user: 1,500 × $0.03 = $45 a month.

On a flat plan at $29 per user, the typical user is fine: $6 is 21% of the price. Each heavy user costs $45 and pays $29, a loss of $16 a month before any other cost.

The whole base costs 95 × $6 + 5 × $45 = $795 against $2,900 of revenue, which is 27%. The 5 heavy users account for $225 of that. So 5% of the customers produce 28% of the cost.

![Engraving of a wooden sluice gate half raised in a narrow mill channel](./4.webp)

Now a tier with a limit. The $29 plan includes 400 answers, and a pack of 500 more costs $30.

- A user at the limit costs 400 × $0.03 = $12, which is 41% of $29. Rule 2 holds.
- A pack costs 500 × $0.03 = $15 to serve, half of its price.
- A heavy user needs 1,500 − 400 = 1,100 extra answers, so 3 packs. They pay $29 + $90 = $119 and cost $45, which is 38%.

No plan loses money, the typical user's plan did not change, and heavy users pay in proportion to what they use. Expect some of them to object. That is a conversation to prepare for, and it is easier than serving them at a loss.

## What the method leaves out

Model prices move, and different models count tokens differently for the same text. Repeat the calculation whenever you change the model.

The method covers the AI line only. Hosting, support, payment fees and the cost of winning a customer need their own lines. Tax and invoicing rules for usage billing differ by country, so ask an accountant before you bill overage.

It says nothing about what customers will pay. That comes from the value of the result and from what the alternatives cost, and the only reliable test is to show the price to real buyers.

It also assumes you can measure usage per customer. If the product cannot yet say who spent what, build that first. I would put it in the first version, next to login and billing, when deciding [what an MVP keeps and what it cuts](/blog/mvp-in-twelve-weeks).

## A decision rule

- If the heavy user's AI cost is under 10% of the plan price, charge per seat and move on. AI is not your biggest cost yet.
- If the typical user fits under 25% and the heavy user does not, use tiers with limits and paid packs.
- If customers differ 10 times or more in volume, or actions differ widely in cost, sell usage or credits with a minimum monthly fee.
- If even the typical user costs more than half of any price the market will accept, the pricing page cannot fix it. Reduce the cost per action first.

## Common questions

### How much does an AI feature cost per user?

It depends on three numbers: actions per user per month, tokens per action, and the model's price per million tokens. Multiply them, add a margin for retries, and work it out separately for the typical and the heavy user. The honest source for the first two numbers is your own log.

### Should an AI product charge per seat or per usage?

Per seat works when the AI cost per user is small and even. When usage varies a lot between customers, a fixed tier with an included amount and a published price for more gives buyers a predictable bill and protects your margin.

### How do AI credits work?

A credit is the product's own unit. The customer buys a number of credits, and each action spends some according to a public table. Keep the table short, and say clearly whether unused credits carry over to the next month.

### What margin should an AI SaaS aim for?

There is no single figure. I check that the AI cost stays under about a quarter of the price for a typical customer and under half for one who uses everything included, and that no plan can run at a loss.

Run the numbers for your own product before you publish a price. If you want a second pair of eyes on them, [write to me](/contact).
