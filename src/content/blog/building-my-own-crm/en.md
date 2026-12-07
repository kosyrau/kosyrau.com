---
title: "Why this site runs on a CRM I built myself"
description: "A build log of the small CRM inside kosyrau.com: what it does, why I built it, what rented CRMs do better, and a rule for your own decision."
date: 2026-11-14
tags: [Build, Operations]
keywords: ["build your own CRM", "custom CRM", "custom CRM vs SaaS CRM", "simple CRM for small business", "SQLite CRM"]
cover: ./cover.webp
coverAlt: "Engraving of a joiner's workshop with a half-built cabinet of small drawers"
---

Every enquiry and every payment on this site lands in a CRM that I built, not one that I rent. For most small businesses that would be the wrong call. This is a build log of what the system does, why it made sense here, what a rented CRM still does better, and a rule you can apply to your own case.

## What the CRM does

A CRM, short for customer relationship management, is the place where every enquiry is written down together with its status and its next step. Without one, the pipeline lives in an inbox and in somebody's memory.

Mine is small. A pipeline is the row of stages a deal passes through, from the first message to paid or lost, and the system is built around that one idea. The whole feature list fits in a table.

| Part | What it does | Why it is there |
| --- | --- | --- |
| Pipeline board | Shows every deal as a card in the column of its stage | One look tells me what is waiting |
| Deal card with a feed | Keeps everything that happened to a deal in time order | No hunting through email for context |
| Tasks | Attach a next step to a deal | A deal without a next step goes quiet |
| Stage rule | Creates a task when a deal enters a stage | The follow-up does not depend on my memory |
| Statistics | Summarise the pipeline in numbers | I can see where deals stall |
| CSV export | Saves the data as a plain table file | The data can leave whenever I want |
| Outgoing webhook | Sends a message to another system when something happens | Other tools can react without me |

Leads arrive from two places: the form on the site and PayPal payments, because the fixed-price services can be bought online. The data sits in SQLite, a database that is stored as a single file.

The board is an old idea. A clerk's rack of pigeonholes in a 19th-century office worked the same way: one slot per stage, and every paper in exactly one slot.

## The reasons for building it

The first reason is the shape of the intake. Both sources of leads, the form and the payment, are already code on this site. Writing a deal straight into the site's own database takes a few lines. Sending it to an outside CRM takes an account, an API key, a connector and something that watches the connector.

Every connector is a place where a lead can get lost without anyone noticing. I describe that chain in [the path of a lead from the ad click to the deal in the CRM](/blog/lead-path-click-to-crm). Here the chain is short on purpose: the visitor submits or pays, and the deal exists.

![Engraving of a wooden rack of pigeonholes with folded papers in several slots](./1.webp)

The second reason is the size of the process. I sell a short list of services at fixed prices. That needs a board, a card, tasks and one rule. A commercial CRM would give me those plus a few hundred things I would never open, and I would pay for the seat every month.

The third reason is control over the data. One file on a server I manage is easy to back up, easy to move and easy to read. The site itself is [self-hosted with Coolify](/blog/self-hosting-with-coolify), so the CRM did not add a new place to look after.

The fourth reason is the honest one. I am a developer, and building small business systems is what I sell. The usual objection to custom software, that you then need a developer on call, does not apply to me. It probably applies to you, which is why the rule at the end is stricter than my own choice.

## What it took

I am not going to quote hours, because mine would tell you little about yours. The list of pieces is more useful. A small CRM is seven of them, listed in the order I would build them.

1. **The data model.** Four kinds of record: deals, stages, tasks and feed entries. If these are right, everything else is screens.
2. **Intake.** The form handler and the payment handler each create a deal, so a paid order and a plain question arrive in the same pipeline.
3. **The board.** Columns for stages and cards that move between them. This is the screen used every day, so it has to be fast and plain.
4. **The deal card.** The contact and the feed, which is a running record of what happened to the deal. Open the card and you know the whole story without asking anyone.
5. **Tasks and the rule.** When a deal enters a stage, a task appears. One rule sounds modest, but it is the difference between a list of names and a process.
6. **Statistics.** A few numbers on the pipeline. Enough to see where deals pile up.
7. **The ways out.** CSV export and an outgoing webhook. A webhook is a message that the system sends to an address you choose when an event happens, so that another tool can act on it.

The seventh piece is not an afterthought. I build the exit before I need it. If the business outgrows this system, the export takes the history to whatever comes next, and the webhook lets other tools listen in the meantime.

![Engraving of a pocket watch on a chain lying on a closed notebook](./2.webp)

Then there is the part nobody lists as a feature. Any CRM on a public website needs a locked door, backups that leave the server and a way to deploy changes without breaking what is stored. That work is invisible when it is done well, and it is a fair share of the total.

## What a rented CRM still does better

Products such as HubSpot, Pipedrive and Zoho CRM have had many years and many engineers. A system built for one site does not compete with that, and I would not pretend otherwise.

A mature rented CRM is ahead in these areas:

- **Email and calendar.** Messages and meetings attach themselves to the right contact. In a small custom system that is a project of its own.
- **Phones.** A mobile app, call logging and often telephony. A salesperson on the road needs these on day one.
- **Teams.** Roles, permissions, territories and a record of who changed what.
- **Integrations.** Ready connections to accounting, advertising, support desks and hundreds of other tools.
- **Reporting.** Forecasts, funnels and dashboards that a sales manager already knows how to read.
- **Upkeep.** Security fixes, new features and support arrive without you asking.
- **Hiring.** A new employee may already know the tool.

If you need three or more items from this list, the decision is already made. Rent.

## An example with made-up numbers

Take a company with 4 salespeople. A rented CRM costs them $40 per user per month, which is 4 × $40 = $160 a month. A custom CRM costs $7,000 to build and needs 2 hours of a developer's time each month at $70 an hour, which is $140 a month.

On subscription alone, building saves $160 − $140 = $20 a month. The payback is $7,000 ÷ $20 = 350 months, or about 29 years. Nobody should build a CRM to save the subscription.

Now add fit. Suppose the rented CRM does not receive orders from the company's own shop, so each salesperson spends 2 hours a week copying them in, at a cost of $30 an hour. Suppose 70% of that copying would disappear in a system built around the shop. With the formula from [how to calculate the payback of automation](/blog/automation-payback):

- Hours saved: 4 × 2 × 4.33 × 0.7 = 24.248 hours a month.
- Money saved: 24.248 × $30 = $727 a month.
- Total gain from building: $727 + $20 = $747 a month.
- Payback: $7,000 ÷ $747 = 9.4 months.

Under a year, so it looks like a good candidate. But there is a third option. A connector between the shop and the rented CRM might cost $1,500 to set up and would save the same $727 a month. Its payback is $1,500 ÷ $727 = 2.1 months.

![Engraving of a hansom cab waiting at a kerb with its lamp lit](./3.webp)

That is the comparison that matters. The fair rival of a custom CRM is a rented CRM plus the automation that closes its gaps. Building wins only when the gap cannot be closed that way, or when closing it costs more than building.

## What the numbers leave out

The example treats upkeep as 2 quiet hours a month. Real upkeep comes in lumps: nothing for a quarter, then a week when a payment provider changes its interface.

It also treats the build price as final. A first version at a fixed price is honest about the first version only, and the second year is when the requests arrive.

It leaves out the single point of knowledge. If one person built the system and that person is unavailable, the business is stuck with software nobody else understands. Documentation and a clean handover reduce this risk but do not remove it.

It leaves out the features you will want later. Each one is cheap on its own. Together they are how a small tool turns into a second product that you maintain without ever selling it.

On the other side, it leaves out what renting costs beyond the invoice. Prices change, plans get rearranged, and moving years of history out of a vendor's system is rarely as easy as moving it in. Read the export options before you sign, and check the current price list.

## A rule for building your own

I treat this as a narrow case of the wider question in [build or buy for custom software against another subscription](/blog/build-or-buy-software). For a CRM the rule is strict.

Build your own only when all five are true:

- the feature list fits on one page and has been stable for a year;
- your leads come from systems you already own, such as your own site or shop;
- 5 people or fewer will use it;
- a developer you trust will maintain it, and the code and accounts belong to you;
- export exists from the first version.

Rent when any of these is true: the sales team lives in email and on the phone, the process still changes every month, you need reports for a board or an investor, or no developer is within reach.

![Engraving of a tailor's dummy wearing a half-sewn jacket with a measuring tape](./4.webp)

Most small businesses fall into the second group, and that is fine. A rented CRM with two or three well-made automations around it covers a great deal of ground. Tools such as n8n, Make and Zapier exist for exactly that.

## Common questions

### Is it cheaper to build your own CRM than to pay for one?

Rarely, if you count only the subscription. A build costs thousands of dollars up front and still needs monthly attention. It pays back when it removes manual work that a rented CRM cannot remove, so run that calculation before anything else.

### Is SQLite enough for a CRM?

For a small one, yes. The SQLite project's own guidance on [appropriate uses](https://www.sqlite.org/whentouse.html) says it works well for most low to medium traffic websites, and it recommends a client/server database when many processes must write at the same instant. A handful of people moving cards is far from that.

### Can I move from a custom CRM to a rented one later?

Yes, if the custom one can export. A CSV file with deals, contacts and dates imports into almost any commercial CRM. The feed of notes is harder to carry over, so decide early how much history you need to keep.

### What is the minimum a small CRM needs?

A pipeline with stages, a card for each deal, a next step with a date and one automatic reminder. Add export so that you are never locked in. Everything beyond that should wait until someone asks for it twice.

If you are weighing the same choice, the [contact page](/contact) is the place to send me the process and its numbers.
