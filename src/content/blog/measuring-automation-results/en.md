---
title: "Measuring automation after launch: the numbers to watch"
description: "Check whether a live automation pays: set a baseline, track six numbers, put them on a one-page monthly report and decide to fix, extend or stop."
date: 2026-08-29
tags: [Automation, ROI]
keywords: ["measure automation ROI", "automation KPIs", "automation metrics", "automation report after launch", "automation baseline"]
cover: ./cover.webp
coverAlt: "Engraving of a sailing ship at sea while a sailor pays out a log line"
---

An automation that runs is not yet an automation that pays. The payback you worked out before the build was an estimate, and the only way to turn it into a fact is to measure after launch. This article gives the six numbers to watch, the baseline they are compared with, and a one-page report that ends in a decision every month.

## The step after launch

My framework has six steps: Discover, Identify, Design, Build, Optimize and Scale. Most of the attention goes to Build. Optimize is the step where the system is measured and whatever underperforms is fixed, and it is where the money promised in Design either appears or does not.

The reason is simple. Before the build you had to guess how much of the task the system would take over and how people would work with it. [The payback formula](/blog/automation-payback) is open about that: it asks for an automatable share, and for rule-based work with documents and data entry it suggests 60-80%. After launch you no longer need the guess. You can count.

A shipbuilder works the same way. Nobody knows a ship's real speed on the day it slides into the water. It is measured at sea, with a line and a clock, and written in the log every day after.

## The baseline before launch

A baseline is the same set of numbers measured on the old, manual process. Without it every later figure hangs in the air: 50 hours a month spent on review means nothing until you know the task used to take 130.

Measure it for 2 weeks before the build starts and write down 5 things:

1. How many tasks arrive per week: orders, invoices, enquiries.
2. How many minutes a person spends on one task.
3. How long a task waits from arrival to done.
4. How many tasks contain a mistake that is found later.
5. What an hour of that person's time costs, with taxes and overhead.

The details are in my article on [how to measure a process before you automate it](/blog/measure-process-before-automation).

![Engraving of an open brass pocket watch lying beside a sandglass on a table](./1.webp)

If the system is already live and nobody measured, rebuild the baseline. Old records give you the volume and the waiting time. For minutes per task, ask one person to do 20 tasks the old way and time them. An approximate baseline is far better than none.

## The six numbers

Each number answers one question about the system. Together they fit in a table.

| Number | How to get it | What it tells you |
|---|---|---|
| Hours actually saved | Baseline hours minus the hours people still spend | Whether the saving is real |
| Share handled without a person | Tasks finished with no human touch ÷ tasks the system received | How much review is left |
| Error and correction rate | Wrong results in an audited sample, and reviewed tasks a person changed | Whether quality held |
| Time to complete | From arrival to done, typical and slowest | What the customer feels |
| Running cost per task | Monthly bills ÷ tasks | Whether the saving survives the bills |
| Adoption | Tasks sent through the system ÷ all tasks | Whether the team uses it |

**Hours actually saved.** Count the hours people still spend: reviewing what the system flags, fixing its mistakes and doing tasks the old way. Subtract them from the baseline. Do not take the saving from a dashboard that multiplies "tasks processed" by an assumed number of minutes. That is the estimate again, wearing a different hat.

**Share handled without a person.** Some tasks pass straight through. Others go to a person because the system is unsure or the rules demand a check. This is the automatable share from the formula, now measured. I explained in [the 60-80% rule](/blog/human-in-the-loop) why it rarely reaches 100% and should not be pushed there.

**Error and correction rate.** These are two numbers. The correction rate is the share of reviewed tasks that a person changed. The error rate is the share of unreviewed tasks that were wrong, and the only way to know it is to audit a random sample every month. An error nobody looked for is not counted, so a system with no audit always shows zero.

![Engraving of a mahogany case holding six brass dial gauges with their needles at different angles](./2.webp)

**Time to complete.** Measure the elapsed time from arrival to done, not the working time. Look at the typical task and at the slowest 1 in 10, because the slow ones produce the complaints.

**Running cost per task.** Add the monthly bills for AI usage, software and hosting, plus any paid maintenance, and divide by the number of tasks. I broke these bills down in [the real cost of AI automation](/blog/ai-automation-costs).

**Adoption.** This is the share of all tasks that go through the system at all. People route around tools they do not trust, and a task done the old way saves nothing. Low adoption looks like a technical failure in the totals and is usually a human one.

## Where the numbers come from

There are three sources, and the first is the system's own log. It should hold one row per task: when it arrived, when it finished, whether it was done automatically, sent to a person or failed, and whether the person changed the result. Ask for this log when the system is built. Adding it later costs more, and without it most of the six numbers cannot be counted.

The second source is the bills, which give the running cost. The third is a short time sample: for a few days each month, people note the minutes they spend on review and on tasks done by hand. Nobody keeps a timesheet for a whole year, and nobody needs to.

## An example with made-up numbers

Take the company from the payback article. 3 managers each spend 10 hours a week copying orders from email into a CRM, at $25 an hour. The plan assumed a 70% automatable share: 91 hours and $2,273 saved a month, and a $6,000 build paid back in 2.6 months.

The baseline is 3 × 10 × 4.33 = 129.9 hours a month on 1,300 orders, or about 6 minutes an order. Here is month 2 after launch:

- 1,300 orders arrived and 1,100 went through the system. Adoption: 1,100 ÷ 1,300 = 85%.
- 660 were finished without a person. Share: 660 ÷ 1,100 = 60%.
- 440 were sent to review at 4 minutes each: 1,760 minutes.
- 200 were typed in the old way at 6 minutes each: 1,200 minutes.
- An audit of 30 automatic orders took 60 minutes and found 1 error.
- The bills for AI usage, software and hosting came to $210.

People now spend 1,760 + 1,200 + 60 = 3,020 minutes, which is 50.3 hours. The hours actually saved are 129.9 − 50.3 = 79.6, worth 79.6 × $25 = $1,990. After the bills, the net saving is $1,780 a month.

The real payback is $6,000 ÷ $1,780 = 3.4 months, against the 2.6 in the plan. The running cost per task is $210 ÷ 1,100 = $0.19, against $2.50 for 6 minutes of a manager's time.

![Engraving of a bundle of notched wooden tally sticks tied with cord beside a small knife](./3.webp)

So the system pays, a little more slowly than planned, and the report shows where the gap is. The 200 orders that bypass the system cost 20 hours a month, or $500. Of the 440 reviewed orders, people changed 132 and approved 308 as they were, so the review rule is too cautious. Moving half of those 308 to automatic would save 154 × 4 = 616 minutes, about 10 hours.

The audit needs care. 1 error in 30 is 3.3%, but a sample of 30 is too small to tell 3% from 1%. Next month it should be 100 orders.

That gives next month two jobs, in this order: find out why 200 orders bypass the system, then loosen the review rule and watch the error rate while doing it.

## The one-page monthly report

The report is one page with the same layout every month:

- A table with the six numbers as rows and four columns: baseline, plan, last month, this month.
- The net saving in money: hours saved × hourly cost, minus the bills.
- Three lines of text: what changed, what broke, what you decided.

It should take under an hour to fill in. If it takes longer, the log is missing something. The last line matters most, because a report without a decision changes nothing.

Send it to the owner and to the person who runs the process. Keep it monthly for the first 6 months, then move to quarterly once the numbers stop moving.

## What the numbers leave out

Hours saved are not money in the bank. In the example nobody's salary fell by $1,990. The saving becomes real only when the freed hours go to work that was not getting done, so ask what the managers now do with them.

The first month is noisy. People are learning, rules are being tuned and small faults are being fixed. Judge the system on months 2 and 3.

A number that becomes a target gets bent. If the team is praised for a high share handled without a person, doubtful cases stop going to review and the error rate pays for it. Read the six together, never one alone.

The numbers also miss what never happened: the customer who did not leave, the mistake that was not made. Treat the result as a floor.

## The decision: fix, extend or switch off

Every report ends in one of three decisions.

| What the report shows | Decision |
|---|---|
| Net saving on plan, errors at or below the baseline, adoption above 80% | Extend: move on to the next process |
| Saving below plan, with the cause visible in one number | Fix: one change a month, then measure again |
| Error rate above the baseline for 2 months in a row | Fix first: send more tasks to review until it falls |
| Net saving still negative after 3 months of fixes | Switch off and return to the manual process |

Extending is the Scale step of the framework: what works moves on to the next process. Fixing goes one change at a time. With two changes in the same month you will not know which one moved the number.

![Engraving of an iron three-way railway points lever set in a wooden frame](./4.webp)

Switching off is the hard one, because the build is already paid for. That money is spent either way. The only question the report can answer is whether next month is better with the system or without it. Volumes fall, a supplier changes a format, a process disappears, and I listed more of the usual causes in [why AI projects stall](/blog/why-ai-projects-stall).

## Common questions

### How do you measure the ROI of automation after it goes live?

Compare the hours people spend on the task now with the baseline, multiply the difference by the hourly cost and subtract the monthly bills. Divide the build cost by that net monthly saving to get the real payback period.

### What is a good share of tasks handled without a person?

For rule-based work with documents and data entry, 60-80% is a realistic range. A higher share is only good news if the audited error rate stays at or below what people made by hand.

### How long after launch should I wait before judging an automation?

2 to 3 full months. The first month mixes in training, rule changes and early faults, so it tells you more about the launch than about the system.

### What if nobody measured the process before the launch?

Rebuild the baseline from old records and a timed sample of 20 tasks done by hand. It will be rough, and rough is enough to see whether the saving is closer to 80 hours a month or to 20.

The plan was an estimate, and the report is the answer. To see what your measured numbers do to the payback, put them into the [payback calculator](/lab#roi).
