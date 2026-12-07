---
title: "Processes I would not automate"
description: "Use seven tests and a scoring table to spot the processes that should be simplified, deleted or left to people instead of automated."
date: 2026-03-04
tags: [Automation, ROI]
keywords: ["what not to automate", "when not to automate a process", "automation mistakes", "automation candidates", "process automation criteria"]
cover: ./cover.webp
coverAlt: "Engraving of a rope ferry carrying one cart across a quiet river"
---

The payback sum shows which processes are worth automating. It also shows which are not, and those get far less attention. This article lists 7 kinds of process I would leave alone, with a test for each and a cheaper thing to do instead.

## The other side of the payback sum

The [payback formula](/blog/automation-payback) has three moving parts: the hours a system saves, the cost of those hours and the cost of the build. A process fails the sum in one of three ways. The hours are too few. The build costs too much, usually because the process keeps changing. Or one mistake costs more than all the hours saved, which the formula does not count at all.

Randall Munroe drew the first of these as a chart in the xkcd comic ["Is It Worth the Time?"](https://xkcd.com/1205/). It shows how long you can work on making a routine task more efficient before you spend more time than you save over five years. Shaving 5 minutes off a daily task is worth up to 6 days of work. Shaving 5 minutes off a yearly task is worth 25 minutes.

The comic makes its point in one picture, which is more than I can say for this article. The other two ways to fail need tests of their own, and so do a few cases the sum never sees.

## Seven kinds of process

### 1. Too rare

A task done 4 times a year cannot save many hours, however painful each time feels. Painful and rare is the combination that gets automated on emotion.

**The test:** multiply the times per year by the hours each time. Under about 20 hours a year, a build will not pay back at any sensible price.

**Instead:** write a one-page checklist the day after you next do the task, while the steps are fresh. Most of the pain of a rare task is remembering how it goes.

### 2. Too changeable

A new service, a pricing experiment, a routine the team rearranges every month. Automation fixes the steps in software, and every change after that is a paid change.

**The test:** count how many times the steps changed in the last 6 months. More than twice means wait.

![Engraving of an arrow-shaped weather vane turning on the ridge of a slate roof](./1.webp)

**Instead:** do it by hand and keep notes. A process that has run the same way for 3 months has earned its automation.

### 3. Too dependent on judgement

Pricing an unusual job, choosing between two candidates, deciding whether a late payer gets more time. The work looks like a set of steps, and it is really a decision made from experience.

**The test:** ask two experienced people to write the rule down. If they write different rules, or the honest answer is "it depends", there is no rule to automate.

**Instead:** automate the preparation. A system can collect the history, the numbers and the documents on one page, so the person decides in 2 minutes instead of 20. The decision stays with the person.

There is a legal side too. In the EU, Article 22 of the [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj), the data protection regulation, gives people the right not to be subject to a decision based solely on automated processing when it has legal or similarly significant effects on them. Check the current rules or ask a lawyer before a system decides anything about a person.

### 4. Too costly when it goes wrong

Paying suppliers, emailing the whole customer list, deleting records, filing with an authority. A person makes this kind of mistake once. A system repeats it for every record in the batch.

**The test:** ask what one wrong run costs and whether it can be undone. If the answers are "a lot" and "no", full automation is the wrong shape.

**Instead:** automate up to the last step. The system prepares the payment batch or the draft, and a person looks at it and presses the button. Add limits as well: a maximum amount, a maximum number of recipients.

### 5. Already broken

If a process produces errors, rework and arguments when people run it, software will produce the same errors sooner. Automating a mess makes a faster mess.

**The test:** ask 3 people who do the work to describe the steps, separately. Three different descriptions mean there is no process yet, only habits.

![Engraving of a tangled heap of ship's rope lying on a stone quay](./2.webp)

**Instead:** agree on one way, run it by hand for a month, then count the hours. I describe the counting in [how to measure a process before you automate it](/blog/measure-process-before-automation).

### 6. Not needed at all

The weekly report nobody opens. The approval that is always given. The second entry of the same data into a spreadsheet, kept from a time when the main system was not trusted.

**The test:** ask who uses the output and what they would do without it. If nobody can say, pause the step for 2 weeks with the owner's agreement and see who asks.

**Instead:** delete it. Zero hours beats 70% of the hours.

### 7. Too personal

A complaint from a long-standing customer. Bad news about a delay. Thanks after a large order. These moments carry the relationship, and the customer can tell who wrote.

**The test:** ask whether the customer would be upset to learn that no person was involved. If yes, a person does it.

**Instead:** automate the reminder and leave the message. The system notices the moment and puts a task in front of the right person.

The first reply to a new enquiry is the opposite case. There an instant automatic confirmation helps, as I explain in the article on [speed to lead](/blog/speed-to-lead), because the customer wants to know the form worked.

## What to do instead

Three tools are cheaper than a build, and they work in a fixed order.

1. **Delete.** Remove the steps nobody needs.
2. **Simplify.** Fewer steps, fewer handovers, one place for the data.
3. **Template.** A checklist, a saved reply, a document with the blanks marked, a spreadsheet with the formulas already in it.

Each step makes the next one cheaper. A process with 12 steps becomes one with 7, the 7 get a checklist, and what is left to automate is smaller and clearer than what you started with. Sometimes nothing is left, and that is a good result too.

| Kind | The test | Instead |
| --- | --- | --- |
| Too rare | Under about 20 hours a year | Checklist |
| Too changeable | Steps changed more than twice in 6 months | By hand, with notes |
| Judgement | Two people write different rules | Automate the preparation |
| Costly mistakes | A wrong run cannot be undone | Draft by system, approval by person |
| Broken | Three people describe three processes | Agree, run, measure |
| Not needed | Nobody can name the user of the output | Delete |
| Personal | The customer would mind | Reminder to a person |

If you are still looking for candidates, the "Where the hours go" checklist in the [Lab](/lab) lists ten places where small teams lose time to manual work.

## The scoring table

For a quick verdict, I score a process on 5 questions, from 0 to 2 each.

| Question | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Frequency: how often does it run? | A few times a year | Monthly | Weekly or daily |
| Stability: did the steps change in 6 months? | More than twice | Once or twice | No |
| Rules: would two people write the same rule? | No | For most cases | Yes |
| Mistakes: can a wrong run be undone? | No, and it is expensive | With effort | Easily |
| State: does it work when done by hand? | No | Mostly | Yes |

The total is out of 10. From 8 to 10, run the payback sum and build. From 5 to 7, fix the weak row first or automate only the rule-based part. At 4 or below, delete, simplify or template.

![Engraving of a straw archery target on a stand with three arrows in it](./3.webp)

One row has a veto. A 0 for mistakes means a person stays at the last step, whatever the total says.

## An example with made-up numbers

Take a company with 3 candidates and score each one.

**Annual price list update.** 2 people spend 16 hours each, once a year. That is 32 hours a year, or 32 ÷ 12 = 2.67 hours a month. At $30 an hour the saving is 2.67 × $30 = $80 a month. A $3,500 build pays back in 3,500 ÷ 80 = 44 months.

**Order entry from email into the CRM.** This is the example from the payback article: 3 × 10 × 4.33 × 0.7 = 90.9 hours a month, $2,273 at $25 an hour, and a $6,000 system paid back in 2.6 months.

**Discount approvals.** 1 manager spends 3 hours a week, and at most 30% of it is routine: 1 × 3 × 4.33 × 0.3 = 3.9 hours a month. At $50 an hour that is $195 a month. A $4,000 build pays back in 4,000 ÷ 195 = 20.5 months.

| Process | Frequency | Stability | Rules | Mistakes | State | Score | Payback | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Price list | 0 | 2 | 2 | 1 | 2 | 7 | 44 months | Checklist |
| Order entry | 2 | 2 | 2 | 2 | 1 | 9 | 2.6 months | Automate |
| Discounts | 2 | 1 | 0 | 1 | 2 | 6 | 20.5 months | Prepare the facts, person decides |

The price list scores 7 and still fails, because the hours are not there. The discounts run every week and fail on rules. Neither the score nor the sum is enough alone.

## What this list leaves out

The thresholds are my rules of thumb. Twenty hours a year and two changes in 6 months are places to start asking questions, and your numbers may sit a little either side.

Processes also move between kinds. A changeable routine settles down, a rare task becomes weekly when the company grows. I would score the same list again every 6 months.

![Engraving of a stone sundial on a pedestal with ivy climbing its base](./4.webp)

AI has moved the line on one kind of work. Reading free text, such as sorting incoming email or pulling values out of invoices, used to need a person and can now be automated with a review step, as in [AI document processing](/blog/ai-document-processing). The decision at the end has not moved. If two people cannot agree on the rule, a model cannot follow it either.

The sum uses today's volume and counts only hours. A plan that will triple the orders next year, or a requirement to keep a record of every step, can justify a build that the numbers alone would refuse.

## A decision rule

Automate when three things hold together: the payback is under a year, the score is 8 or more, and there is no veto.

If the payback is over two years or the score is 4 or below, do the cheap thing and score the process again in 6 months. In between, automate the rule-based part and leave the rest with a person.

## Common questions

### What processes should not be automated?

The ones that are too rare to save hours, still changing, dependent on judgement, expensive to get wrong, already broken, unnecessary or personal. Each has a simple test, and most have a cheaper fix than software: a checklist, a simpler process or deletion.

### Is it worth automating a task I do once a month?

Usually not with a custom build. A monthly task of 2 hours is 24 hours a year. At $30 an hour that is $720, so a $3,500 system would need almost 5 years to pay back. A template or a checklist takes an hour to make and removes most of the effort.

### Should I fix a process before automating it?

Yes. Software repeats the steps you give it, including the wrong ones. Agree on one way of doing the work, run it by hand long enough to trust it, and only then automate.

### Can AI automate decisions that need judgement?

It can prepare them well: gather the facts, summarise the history and suggest an option. I would keep the decision with a person wherever it affects a customer, an employee or a large sum, and where the law requires human involvement.

## The next step

Put the numbers of your own candidate into the [payback calculator](/lab#roi), then score it with the table above before you trust the result.
