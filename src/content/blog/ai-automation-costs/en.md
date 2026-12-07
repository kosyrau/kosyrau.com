---
title: "The real cost of AI automation: build, run and maintain"
description: "Budget an AI automation in full: discovery, build, integrations, model usage, hosting, monitoring and maintenance, with a worked example."
date: 2026-05-05
tags: [Automation, ROI]
keywords: ["AI automation cost", "how much does AI automation cost", "AI running costs", "LLM token costs", "automation maintenance cost", "automation budget"]
cover: ./cover.webp
coverAlt: "Engraving of a steam locomotive taking on water and coal at a small depot"
---

The simple payback formula asks for one cost: the price of the build. A working automation has several more, some paid once and some every month, and the monthly ones decide whether the saving is real. This article lists them, explains how AI usage is priced, and works through a full budget for one process.

## Two kinds of cost

Think of a delivery van. The purchase price is one number, and fuel, insurance and servicing are another set that never stops. An automation works the same way: there is what you pay to get it, and what you pay to keep it running.

| Cost | When | What drives it |
| --- | --- | --- |
| Discovery | Once | How well the process is already understood |
| Build | Once | The number of steps and exceptions |
| Integrations | Once, then upkeep | The number of systems touched |
| Testing and training | Once | Your own team's hours |
| Model usage | Monthly | Volume and length of the documents |
| Hosting and platform | Monthly | Mostly fixed |
| Monitoring | Monthly | Somebody's hours |
| Maintenance and changes | Monthly | How often your business changes |

The [four-number payback formula](/blog/automation-payback) uses only the second row. That is fine for a first look. Before you sign anything, fill in the other seven.

## Discovery before the build

Discovery is the work of finding out how the process really runs: who does what, how often, and where the exceptions hide. I covered the measuring part in the article on [how to measure a process before you automate it](/blog/measure-process-before-automation).

It has a price even when nobody invoices for it. Your people spend hours explaining their work and pulling examples. If an outside person does the mapping, there is a fee as well. My own AI Business Audit, listed on [the services page](/services), is $950 and takes 1 to 2 weeks.

Skipping discovery does not remove the cost. It moves it into the build, where the same questions surface as change requests at a higher price.

## The build and the integrations

The build is the number everyone asks about, and for one process it should be a fixed price agreed before work begins.

What moves that price most is integrations. An integration is a connection between the automation and one of your systems: the mailbox, the CRM, the accounting package, a shared spreadsheet. Each one has to be reached, read, written to and tested.

![Engraving of two iron pipes joined by a bolted flange with a hand wheel](./1.webp)

Systems with an API, a door that software offers to other software, are cheap to connect. Old desktop programs and portals that only a person can click through are expensive. So count the systems before you ask for a quote. A process that touches 2 systems and one that touches 5 are different projects, even when the steps look alike.

Every integration is also a future maintenance item. When the other vendor changes its system, your connection is the thing that breaks.

## Model usage and token prices

The AI model is rented, and the rent is metered. The unit is the token, a piece of a word. OpenAI's rule of thumb for English is that [one token is about three-quarters of a word](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them), so 100 tokens are roughly 75 words.

Vendors such as [OpenAI](https://developers.openai.com/api/docs/pricing), [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) and [Google](https://ai.google.dev/gemini-api/docs/pricing) publish prices per million tokens. Three things about those price lists matter to a budget.

- **Input and output are priced separately.** Input is everything you send: the instructions and the document. Output is what the model writes back, and it costs several times more per token.
- **Models come in sizes.** The smaller models cost a fraction of the largest ones, and many routine tasks do not need the largest.
- **There are discounts.** Work that can wait is often about half price through batch processing, and text repeated in every request, such as the instructions, can be billed at a reduced cached rate.

I am not quoting current prices because they change. Read the price list on the day you budget, and note the date next to whatever you copy from it.

## An estimate of monthly usage

You do not need a developer to estimate the bill. You need a sample and a multiplication.

1. Count the units per month: documents, emails or orders.
2. Run 20 real ones through the model and read the token counts from the vendor's usage report: input and output per unit.
3. Multiply units × tokens per unit ÷ 1,000,000 × the price per million. Do it separately for input and output.
4. Add 30% for retries, longer documents and growth.

Two details catch people out. The first is that the instructions are sent with every single unit, so a long prompt is paid for thousands of times.

![Engraving of a brass gas meter with blank dials and a coiled supply pipe](./2.webp)

The second is that the three-quarters ratio is for English text. Other languages and messy scans can produce more tokens for the same page, which is another reason to measure and not guess.

## Hosting, monitoring and maintenance

**Hosting** is where the automation lives. It is either a subscription to an automation platform or a small server, and it is usually the most predictable line. I compared the platforms in [n8n, Make or Zapier](/blog/n8n-vs-make-vs-zapier).

**Monitoring** is the line most budgets forget. Automations fail quietly: a supplier changes an email layout, a password expires, a field is renamed. Somebody has to see the alert and clear the queue of items the system could not handle. That somebody has an hourly cost.

**Maintenance** is the work of keeping it alive as the world around it moves. Vendors retire old model versions, and the replacement has to be tested against your documents before the switch. Connected systems get updated. As a rule of thumb I budget 15% to 20% of the build price per year.

## Change requests and training

Your business will not stand still for the automation. A new document type, a new supplier or a new approval rule each mean a small piece of extra work. I set aside about 10% of the build price per year for changes, and I would be suspicious of a budget with nothing in that line.

Training is paid in hours. The people who used to do the task now review the system's output and handle the exceptions, and they need to learn that new job. The share that stays with them is the subject of [the 60-80% rule](/blog/human-in-the-loop).

![Engraving of an oil can, a spanner and a folded rag on a workbench](./3.webp)

Do not count that review time twice. The payback formula already leaves 20% to 40% of the hours with people, so it is inside the saving, not on top of the costs.

## A worked budget with made-up numbers

Take the example from the payback article. Three managers each spend 10 hours a week copying orders from email into a CRM, their time costs $25 an hour, and 70% can be automated. The saving is 3 × 10 × 4.33 × 0.7 × $25 = $2,273 a month. Against a $6,000 build, the simple payback is 2.6 months.

Now the full one-off cost.

| One-off item | Amount |
| --- | --- |
| Discovery | $950 |
| Build | $6,000 |
| One extra integration with the accounting system | $1,200 |
| Testing and training: 24 staff hours × $25 | $600 |
| **Total** | **$8,750** |

For model usage, say there are 2,000 orders a month, and the sample shows 2,500 input tokens and 500 output tokens per order. At a made-up price of $3 per million input tokens and $15 per million output tokens, input is 5 million tokens × $3 = $15 and output is 1 million tokens × $15 = $15. With 30% on top, $30 becomes $39.

| Monthly item | Amount |
| --- | --- |
| Model usage | $39 |
| Platform and hosting | $50 |
| Monitoring: 1.5 hours a week × 4.33 × $25 | $162 |
| Maintenance: 15% of $6,000 ÷ 12 | $75 |
| Changes: 10% of $6,000 ÷ 12 | $50 |
| **Total** | **$376** |

The net saving is $2,273 − $376 = $1,897 a month, and the payback is $8,750 ÷ $1,897 = 4.6 months. That is nearly double the simple answer, and the project is still a good candidate.

Two things stand out. Model usage, the cost people worry about most, is the smallest line. The person who watches the system is the largest.

Now make the process smaller: 1 manager instead of 3. The saving drops to $758 a month, while the running costs barely move, because only model usage follows volume. Even at the same $376, the net saving is $382 and the payback is $8,750 ÷ $382 = 23 months. The same build has gone from an easy yes to a doubtful one.

## Running costs in plain sight

Running costs grow when nobody looks at them. Four habits keep them visible.

- **One line per automation** in the monthly accounts, not a share of a general software bill.
- **A separate key per automation.** A key is the password your system uses with the model vendor. With one key per process, the vendor's usage report splits the bill for you.
- **A spending limit or alert** in the vendor's console, where one is offered, set a little above the estimate.
- **Cost per unit.** Divide the month's running cost by the units processed. In the example, $376 ÷ 2,000 orders is about $0.19 an order.

That last number is the one to watch over time.

![Engraving of a glass water gauge on a boiler with a hand lantern beside it](./4.webp)

If cost per unit rises while volume is flat, something has changed: a longer prompt, more retries or a bigger model than the task needs.

## What a budget cannot predict

A budget is an estimate made before the system has met real work. Vendors change prices, in both directions. Volume grows or shrinks. Accuracy can drift when the incoming documents change shape, and the cost of one error that slips through, such as a wrong invoice sent to a customer, sits outside any table.

So treat the figures as a first draft. After 3 months of real use, replace every estimate with the actual number and run the payback again.

## A decision rule

Subtract the monthly running costs from the saving before you divide. If the net payback is under a year, the process is a good candidate. If it is over two years, automate something else first.

I add two checks of my own. If running costs eat more than about a third of the gross saving, the process is too small or the design too heavy. And if nobody can be named as the person who watches the system, do not build it yet.

## Common questions

### How much does AI automation cost for a small business?

For one process, expect a one-off cost for discovery, build and integrations, plus a monthly cost to run it. My Automation Sprint, which covers one process end to end, starts from $3,500. The monthly side depends on volume and on who monitors the system, and the worked budget above shows how to estimate it.

### What are tokens in AI pricing?

Tokens are the pieces of text a model reads and writes, roughly three-quarters of an English word each. Vendors charge per million tokens, with one price for what you send and a higher one for what the model writes back.

### Is the AI model the biggest running cost?

Often it is not. In the worked budget above it is the smallest line, and the hours of the person who monitors the system cost four times as much. The model becomes the main cost at high volumes or when very long documents are sent with every request.

### How much should I budget for maintenance?

My rule of thumb is 15% to 20% of the build price per year, plus about 10% for changes and an hour or two a week of someone's attention.

Work out the gross saving in the [payback calculator](/lab#roi), then subtract your monthly running costs before you trust the result.
