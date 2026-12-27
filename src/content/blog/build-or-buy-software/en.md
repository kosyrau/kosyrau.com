---
title: "Build or buy: custom software against another subscription"
description: "Decide between a SaaS subscription and a custom tool with six questions, a scoring table and a three-year cost sum you can redo with your own numbers."
date: 2026-04-04
tags: [Build, ROI]
keywords: ["build vs buy software", "custom software vs SaaS", "total cost of ownership software", "when to build custom software", "SaaS subscription costs"]
cover: ./cover.webp
coverAlt: "Engraving of a shipyard with a hull on the slipway and a steamer at the quay"
---

Every process in a company reaches the same fork: pay for another subscription, or have a tool built that does exactly what you need. Both answers are right for some processes and expensive for others. This article gives you six questions, a scoring table and a three-year sum to tell which is which.

## The default answer

The default is to buy. Email, accounting, payments, video calls and payroll work the same way in every company, and thousands of customers share the cost of the software behind them. Building your own version of a common thing means paying alone for what others split.

I follow that default myself. This site takes payments through PayPal, and I work with n8n, Make and Zapier when a ready-made connector does the job.

I also sit on the other side of the table. This site runs on a CRM I built for it, and one of my own products, [Vernu](/work/vernu), is a subscription service in development. So I have no reason to tell you that one answer is always right.

A subscription is the right start. Six questions decide when it stops being the right answer: fit, cost, data, integration, speed and vendor risk.

## Fit to your process

Software you buy was designed for the average customer. The question is how far your process is from average.

Write the process down step by step and mark each step: the tool does it, the tool does it awkwardly, or the tool does not do it. The steps in the third group do not disappear. They move into a spreadsheet next to the tool, into copy and paste, or into somebody's memory.

That side work is the real cost of a poor fit, and it never appears on the invoice. [How to measure a process before you automate it](/blog/measure-process-before-automation) shows how to count those hours.

![Engraving of a cobbler's wooden shoe last standing beside a finished leather boot](./1.webp)

A rule of thumb I use: if the tool covers the process with small workarounds, buy. If one step in the middle needs a person to carry data by hand every day, the fit is poor, however good the tool is.

## Cost over three years

Compare over three years, not one month. A subscription looks cheap per month and a build looks expensive per invoice, and both impressions mislead. Three years is long enough for team growth and a price rise to show, and short enough that you can still guess your headcount.

The subscription side of the sum:

- seats × price per seat × 36 months, with the headcount you expect, not the one you have;
- the tier you will need, not the one you start on, since API access, reporting or permissions often sit on a higher plan;
- add-ons and connector tools that make it talk to your other systems;
- the hours of side work from the fit question, priced at what those people cost.

The build side:

- the price of the build;
- maintenance, for which I plan 15 to 20% of the build price per year (a planning assumption, not a law);
- hosting and, if the tool uses AI, the usage fees;
- the move: importing data and training the team.

Per-seat pricing is what makes the two lines cross. A subscription's cost grows with every hire. A custom tool costs the same for 5 users or 50. A fee per use crosses them too: [AI support, sold per solved ticket](/blog/ai-customer-support-cost), is the clearest example.

## Data, integration, speed and vendor risk

**Data.** With a subscription your data lives in the vendor's system, in the vendor's format. Check what you can export, in what form, and whether the export includes history and attachments. With a custom tool the database is yours. When I build for a client, the code, accounts and documentation belong to the client after the final payment, and I would expect the same clause from any builder.

**Integration.** A tool that cannot exchange data with your other systems creates copy and paste. Check that the subscription has an API, a door through which other programs can read and write its data, and which plan includes it. Connector tools can bridge many gaps, and I compare three of them in [n8n, Make or Zapier: how I choose for each job](/blog/n8n-vs-make-vs-zapier).

![Engraving of an iron strongbox with its lid open and a large key in the lock](./2.webp)

**Speed.** A subscription works this week. A build takes weeks or months, and the team waits. If the problem is costing money now, buy now and decide about building later, with real usage data in hand.

**Vendor risk.** A vendor can raise the price, move a feature you rely on to a higher tier, be acquired or close. You control none of it. Custom software carries the opposite risk: it depends on whoever built it. Reduce that with documentation, common technology and code you own.

## How AI coding tools moved the line

Building has become cheaper, and the reason is AI coding tools. In Stack Overflow's [2025 developer survey](https://survey.stackoverflow.co/2025/ai), 84% of respondents said they use or plan to use AI tools in their work.

What got cheaper is the first version: screens, forms, standard logic. A small internal tool that was too expensive to justify a few years ago can now be worth building. I describe what that looks like in [Vibe coding for founders: what AI can ship and where it breaks](/blog/vibe-coding-for-founders).

What did not get cheaper is everything around the code. Someone still has to specify what the tool should do, check that it does it, secure it and keep it running. The same survey found that more developers distrust the accuracy of AI tools (46%) than trust it (33%).

The gain is not even, either. In a [2025 study by METR](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), 16 experienced developers working on their own large projects took 19% longer with AI tools than without, while believing they had been faster.

![Engraving of brass dividers and a folding rule lying on a blank drawing sheet](./3.webp)

So the line moved, but only for one kind of tool: a small internal tool with a clear specification. For that kind, building deserves a second look where the answer used to be an automatic buy.

## A scoring table

Score each row 0, 1 or 2, then add them up.

| Question | 0 points | 1 point | 2 points |
|---|---|---|---|
| Fit | Tool covers the process | Small workarounds | Daily side work by hand |
| Three-year cost | Subscription clearly cheaper | Within 20% of each other | Build clearly cheaper |
| Data | Export is complete and easy | Partial export | Data is hard to get out |
| Integration | Connects to everything you use | Needs a connector tool | Cannot reach a system you depend on |
| Speed | Needed this month | Needed this quarter | Can wait for a build |
| Vendor risk | Easy to replace | Painful to replace | The business stops without it |

From 0 to 4, buy. From 5 to 8, buy and build a thin layer around it: an integration, or a small tool for the one step that does not fit. From 9 to 12, get a quote for a build and run the three-year sum.

Do not skip the middle answer. A subscription plus one small custom piece often gets the fit of a build at a fraction of the price.

## A three-year example with made-up numbers

Take a field service company with 12 people on a scheduling subscription at $60 per seat per month. It expects 15 people next year and 18 the year after.

**Buy**

- Seats: year 1, 12 × $60 × 12 = $8,640. Year 2, 15 × $60 × 12 = $10,800. Year 3, 18 × $60 × 12 = $12,960. Together $32,400.
- The higher tier for API access: $150 a month × 36 = $5,400.
- Side work: the tool does not handle one step, so a coordinator keeps a spreadsheet next to it for 4 hours a week. 4 × 4.33 × $30 an hour = $519.60 a month, or $18,706 over 36 months.
- Total: $32,400 + $5,400 + $18,706 = $56,506.

**Build**

- A custom scheduling tool: $18,000.
- Maintenance at 18% a year: $3,240 × 3 = $9,720.
- Hosting and usage: $80 a month × 36 = $2,880.
- The move: 40 hours of import and training at $30 an hour = $1,200.
- Total: $18,000 + $9,720 + $2,880 + $1,200 = $31,800.

On these numbers the build is $24,706 cheaper over three years.

It is not cheaper from day one. The build starts $19,200 behind, the price plus the move. It catches up by about $1,040 a month in year 1 and $1,220 a month in year 2, and overtakes the subscription in month 18.

![Engraving of an hourglass standing beside three stacks of coins of rising height](./4.webp)

Now remove the side work. If the subscription fitted the process, the buy total would be $37,800 against $31,800. A difference of $6,000 over three years does not pay for the risk of owning software, and I would buy.

Then shrink the company. With 5 seats, no growth and no side work, the subscription costs 5 × $60 × 36 + $5,400 = $16,200, about half the build.

The subscription price was never the big number in this example. The spreadsheet next to it was.

## What the sum leaves out

The sum prices money and hours. It does not price your attention. A custom tool needs an owner inside the company who decides what it should do next, and for a busy founder that can be the scarcest thing.

It ignores what the vendor will ship. A good subscription gets better every year without your involvement. A custom tool improves only when you pay for it.

It assumes the build price is right. Software estimates are often low, so ask for a fixed price and a written scope, and add a margin of your own. [An MVP in six to twelve weeks](/blog/mvp-in-twelve-weeks) covers what goes into a first version and what gets cut.

It also treats security and compliance as included. With a subscription the vendor carries most of that work. With your own tool, you do. For anything involving payments, payroll or regulated records, check the current rules or ask a professional before you build.

## The decision rule

Buy when the process is common, the tool fits with small workarounds, and you could replace the vendor without stopping the business.

Build when the process is part of how you earn money, the poor fit costs hours every week, and the three-year build total is clearly below the three-year subscription total with side work included.

In between, buy the subscription and build only the missing piece.

Whatever the score, I would not have a company build its own accounting ledger, payment system, email delivery or payroll for internal use. The rules behind them keep changing, a mistake is expensive, and that work belongs to a product company.

## Common questions

### Is it cheaper to build your own software or pay for SaaS?

For a few users and a common process, the subscription is almost always cheaper. Building wins when per-seat fees grow with the team, when a poor fit creates hours of manual side work, or when you need several subscriptions to cover one process. Compare totals over three years, not monthly prices.

### How much does custom software cost to maintain?

I plan for 15 to 20% of the build price per year, covering updates, small fixes and changes in the services the tool connects to. A tool with many outside connections sits at the upper end. Ask the builder what is included before you sign.

### Can I build an internal tool with AI and no developer?

For a simple tool that only you use, often yes. For anything that holds customer data, handles money or must work every day for a team, have a developer review it. AI tools produce code that looks finished before it is safe.

### What happens to my data if a SaaS vendor shuts down?

Normally you get a notice period and an export, but the export may not include everything or arrive in a form another system can read. Test the export while the vendor is healthy. If the test fails, count that as a point for building or for a different vendor.

## The next step

The three-year sum is the payback formula with a longer horizon. You can run the short version with your own numbers in the [payback calculator](/lab#roi).
