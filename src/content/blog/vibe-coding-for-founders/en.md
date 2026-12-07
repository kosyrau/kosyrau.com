---
title: "Vibe coding for founders: what AI can ship and where it breaks"
description: "Learn what AI coding tools can build for a non-technical founder, where the result breaks, and what to check before customers use it."
date: 2026-02-01
tags: [Build, AI]
keywords: ["vibe coding", "AI coding tools for founders", "build an app with AI", "vibe coding security risks", "AI-built MVP", "non-technical founder"]
cover: ./cover.webp
coverAlt: "Engraving of a shipyard slipway with a half-planked hull and a small finished rowing boat"
---

You can now describe an app in plain English and have working software by the evening. For a non-technical founder that changes what can be tested before anyone is hired, and it adds a new way to get hurt. This article sorts what AI-built software is good for, where it breaks, and what to check before a customer touches it.

## What the term means

The phrase comes from a post by the AI researcher Andrej Karpathy in February 2025. He described [a new kind of coding](https://x.com/karpathy/status/1886192184808149383) in which you tell the AI what you want, accept what it writes and stop reading the code. By November, Collins Dictionary had made "vibe coding" its [word of the year for 2025](https://blog.collinsdictionary.com/language-lovers/collins-word-of-the-year-2025-ai-meets-authenticity-as-society-shifts/).

Since then the term has stretched, and people now use it for 2 different things.

- The original meaning: building software without reading the code.
- The loose meaning: any building with heavy AI help, including by engineers who review every line.

The difference matters here. The risk I describe comes from nobody reading the code. It does not come from an AI having written it.

The tools fall into 2 families. App builders run in the browser: you type a description, and they generate a working app, host it and show it to you. Coding assistants sit inside a programmer's editor and write or change code on request. A founder with no technical background usually starts with the first family.

## What it ships well

Four kinds of thing come out well.

**Prototypes.** A version of your idea that a customer can click through. It answers the question a slide deck cannot: whether people understand the product and want it.

**Internal tools.** A dashboard over a spreadsheet, a quote calculator, a form that produces a report. It has 5 users, they know its quirks, and if it breaks they tell you at lunch.

**Landing pages.** One page that explains an offer and collects an email address. Larger sites are a different budget, which I covered in [what a small business website costs in 2026](/blog/website-cost-2026).

**One-off scripts.** Clean a customer list, merge 2 exports, rename 400 files. The script runs once and is thrown away.

These 4 share a profile. The thing is small, it has few users, it holds nobody else's money or personal data, and you could delete it tomorrow without harm.

A prototype is worth most when it is built to answer one question. Decide the question first, for example whether customers will pay a deposit online. Build only what tests it, and put it in front of 10 real customers.

A comparison I find useful is a garden shed and a house. You can put up a shed from a kit in a weekend, and it does its job. A house looks like a bigger shed, but it has foundations, wiring and plumbing that somebody qualified has signed off. The difference is in what you cannot see from the street.

![Engraving of a small wooden garden shed with its door ajar and a wheelbarrow](./1.webp)

One check before you build even an internal tool: an existing platform may already do the job. Moving data between 2 apps is work for an automation tool, and I compared 3 of them in [n8n, Make or Zapier](/blog/n8n-vs-make-vs-zapier).

## The five places where it breaks

**Security.** Code can work and be unsafe at the same time, and a demo only tests the first. Veracode tested code written by more than 100 language models and found a risky security flaw in 45% of the tests. Newer and larger models did no better ([Veracode's GenAI code security report](https://www.veracode.com/resources/analyst-reports/2025-genai-code-security-report/)).

The typical cases are plain. A secret key sits in code that every visitor's browser downloads. A page checks the login only on the visitor's side, where it can be skipped. A database table is readable by anyone.

That last case has a known cause. On platforms where the browser talks straight to the database, every table needs its own access rules, and Supabase's documentation [says so in a warning box](https://supabase.com/docs/guides/database/postgres/row-level-security).

![Engraving of a heavy iron padlock hanging open on the hasp of a door](./2.webp)

**Payments.** Generated code should never see a card number: use the payment provider's hosted checkout page, so that card data stays on the provider's servers. Stripe's [guide to PCI compliance](https://stripe.com/guides/pci-compliance) explains why that leaves you with the lightest form of compliance paperwork. Then test what a demo skips: a failed card, a refund, a cancelled subscription, a payment confirmed twice.

**Data.** An app's database changes shape as features are added. An AI asked to "fix the error" may rebuild a table and lose what was in it. Without backups, and without a tested way to restore them, the loss is permanent.

**Maintenance.** Nobody has read the code, so nobody knows why it works. Each new request can break an older feature, and without automated tests you hear about it from a customer. Month 2 is harder than day 1.

**Scale.** An app that is quick with 10 users can stall with 1,000, because it loads everything at once or repeats the same expensive request. Where hosting or AI services are billed by usage, the cost climbs together with the slowness.

The table puts the 5 side by side.

| Area | What the demo shows | What production needs |
| --- | --- | --- |
| Security | The login works for you | Every page and request checks who is asking, on the server |
| Payments | A test payment goes through | Hosted checkout, with failures and refunds handled |
| Data | Records save and load | Backups, a tested restore, safe changes of structure |
| Maintenance | Today's features work | Tests that catch what the next change breaks |
| Scale | Fast for 1 user | Fast and affordable for 1,000 |

## The checklist before customers touch it

Run this list before the first real customer signs up. It takes an afternoon.

![Engraving of a brass miner's safety lamp with wire gauze around the flame](./3.webp)

Every point is something a founder can check, or ask about, without reading code.

1. **Secrets.** No keys or passwords in code the browser can download, and none in the code repository. Replace any key that was ever pasted into a prompt.
2. **Access.** Log in as one user and try to open another user's page by changing the address. If it opens, stop.
3. **Database rules.** Tables are closed by default, and each has a rule for who may read and who may write.
4. **Payments.** Hosted checkout only. Try a failed card and a refund before launch.
5. **Backups.** They run automatically every day, and you have restored one at least once.
6. **Limits.** Anything that costs money per use, such as AI calls, emails and text messages, has a cap per user and per day.
7. **Errors.** Failures are reported to you, with enough detail to find the cause.
8. **Ownership.** The code sits in a repository you own, and you can go back to yesterday's version.
9. **Legal pages.** A privacy policy and terms that match what the app does. Payments and personal data are regulated, so check the current rules or ask a professional.
10. **A second pair of eyes.** An engineer spends a few hours reading the parts that handle logins, payments and data.

Points 2 and 5 take about 10 minutes each and need no technical skill. Start there.

## An example with made-up numbers

A founder wants a booking tool for dog groomers. She values her own time at $50 an hour. Compare 3 routes.

**Route 1: hire first.** A developer builds the first version for $12,000 in 8 weeks. The first groomer sees it in week 8.

**Route 2: prototype, then rebuild.** She builds a prototype herself in 30 hours over 2 weeks, with $100 of tool subscriptions. Then 15 groomers try it. They ignore the loyalty points and ask for deposits and text reminders. An engineer rebuilds the tool with that narrower scope for $9,000 in 6 weeks.

- Cost: 30 × $50 = $1,500, plus $100, plus $9,000 = $10,600.
- First feedback in week 2, launch in week 8.

**Route 3: prototype, then harden.** The same prototype, launched without deposits for now. The tool takes no payments and stores only names and appointment times, so an engineer reviews and fixes the existing code: 30 hours at $90 = $2,700, over 2 weeks.

- Cost: $1,500 + $100 + $2,700 = $4,300.
- First feedback in week 2, launch in week 4.

Routes 2 and 3 cost less than route 1, but money is not the main gain. The main gain is 6 weeks: customers reacted in week 2, before the expensive work began. The prototype did its job as a question, even on the route where none of its code survived.

Route 3 stops being enough on the day deposits are added. With payments inside the app, I would take route 2.

## What the checklist cannot do

A checklist is not a security audit. An app can pass all 10 points and still have a hole that only a specialist would find.

![Engraving of a brass diver's helmet with a coiled air hose lying beside it](./4.webp)

The Veracode figure is a benchmark across test tasks. It is not a forecast for your app, which may be better or worse.

The tools improve quickly, and a weakness I name here may be fixed by the time you read this. The categories will stay, because they are about responsibility. Someone has to answer for a customer's money and data, and a prompt cannot.

In regulated fields, such as health, finance or anything aimed at children, this article is not enough. Start with a professional.

## The decision rule

The line runs between software you can afford to lose and software other people depend on.

| Situation | Who builds | Why |
| --- | --- | --- |
| A prototype to show customers | You, with AI | Nothing depends on it yet |
| An internal tool with no sensitive data | You, with AI | Few users, and they can reach you |
| A landing page or a one-off script | You, with AI | Easy to replace |
| Takes payments or stores customers' personal data | An engineer reviews it before launch | Someone must answer for money and data |
| Holds several companies' data in one app | An engineer builds the core | One mistake shows a customer someone else's records |
| Writes into accounting, CRM or stock systems | An engineer reviews it before launch | Wrong data spreads into systems you trust |

When you bring an engineer in, ask for a review before a rewrite: a list of findings ranked by risk, with an estimate for each. Keep the prototype either way. It is the clearest specification you will ever hand over.

The parts that need an engineer are usually the ones nobody sees. [Dotwatt](/work/dotwatt), my macOS app, includes licensing, updates and payments, and none of the 3 appears in a screenshot. Those are the parts I would never ship unread.

## Common questions

### Can a non-technical founder build an app with AI?

Yes, for a prototype or an internal tool. The tools produce a working app from a description. What they do not produce is a person who understands the result, and that matters once customers depend on it.

### Is vibe-coded software safe to launch?

It depends on what the software touches. A landing page or a calculator is low risk. An app with logins, payments or personal data needs the checklist above and a review by an engineer, because code that works can still be unsafe.

### How much does it cost to turn an AI prototype into a real product?

It depends on whether the code is reviewed or rebuilt. In the made-up example above, a review with fixes came to $2,700 and a rebuild to $9,000. Real figures follow the scope, so ask for a fixed quote against a written list of features.

### Will AI replace developers for startups?

It already takes over much of the typing. Someone still has to decide how the system is put together and answer for it when it fails. For a founder the practical change is that an engineer is needed later and for fewer hours.

If you have a prototype and are not sure which side of the line it sits on, [write to me](/contact) and say who will use it and what data it holds.
