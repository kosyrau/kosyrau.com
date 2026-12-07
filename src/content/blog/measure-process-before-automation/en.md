---
title: "How to measure a process before you automate it"
description: "Run a one-week time log, work out a loaded hourly cost and estimate the automatable share, so your payback figure rests on data, not guesses."
date: 2026-01-09
tags: [Automation, ROI]
keywords: ["measure a process before automation", "time study for automation", "loaded hourly cost", "automation ROI calculation", "which process to automate", "automation business case"]
cover: ./cover.webp
coverAlt: "Engraving of a loaded hay wagon standing on a weighbridge beside a small brick hut"
---

The payback formula for automation needs 4 numbers, and most people guess all 4. A guessed input gives a guessed payback. This article shows how to measure each number in about a week, with a time log, a payslip and a sample of real cases.

## The four numbers and where they come from

The [payback formula](/blog/automation-payback) is short.

- Hours saved per month = people × hours per week × 4.33 × automatable share.
- Money saved per month = hours saved × hourly cost.
- Payback period = cost to build ÷ money saved per month.

The 4.33 is the number of weeks in an average month: 52 weeks divided by 12.

Each input has a usual guess and a better source.

| Number | The usual guess | A better source | Effort |
| --- | --- | --- | --- |
| People | "The whole team" | The names of those who touched the task this week | 10 minutes |
| Hours per week | "About 10 each" | A one-week log, or a count of items × a timed sample | 1 week, a few minutes a day |
| Hourly cost | The wage in the contract | Wage plus taxes, benefits and overhead, divided by hours worked | 1 hour with your accountant |
| Automatable share | "Most of it" | A sample of 50 real cases, sorted into standard and exception | 2 hours |

My working assumption is that any round number is a guess until it has been logged. "About 10 hours" and "about 70%" are how people describe a feeling. That feeling helps you choose which process to look at. It cannot tell you how much to spend on it.

## The one-week time log

A week is the shortest period that covers a normal cycle: the Monday backlog, the quiet midweek, the Friday reports. If the task has a month-end peak, log that week as well and keep the 2 sets of numbers apart.

There are 2 ways to log, and the second is usually the better one.

**The diary.** Everyone who touches the task writes down a start time and a stop time, each time they do it. A sheet of paper on the desk is enough. This suits tasks with no countable unit, such as answering supplier questions.

**The count and the sample.** Most office tasks have a unit: an order, an invoice, an application. Your system already knows how many were handled this week, so time a sample of them with a stopwatch, take the average and multiply. This puts less load on the team, and nobody has to rebuild the day from memory.

![Engraving of a sand hourglass standing on a closed ledger with a quill across it](./1.webp)

A few rules keep the log honest.

1. Log as it happens. An entry written at 5pm is a guess with a timestamp.
2. Include the rework: the corrections, the "which customer is this" messages, the second look.
3. Tell the team what is being measured. It is the process, and the sheets can be anonymous if that helps.
4. Pick an ordinary week. Avoid the week of an audit, a holiday or a product launch.
5. For each item, note 2 more things: whether it followed the standard path, and when it arrived and when it was finished.

Rule 5 costs a few seconds per item. It gives you the automatable share and the waiting time later, without a second round of measuring.

If you have not decided which process to log, the checklist "Where the hours go" in [the Lab](/lab) lists 10 places where small teams lose time to manual work.

## The loaded hourly cost

The wage in the contract is not what an hour costs you. On top of it come employer taxes, benefits and paid time off. Then comes the overhead each person carries: software licences, equipment, a desk, a share of management.

For a sense of scale, the US Bureau of Labor Statistics reported that in June 2025 private employers paid an average of $45.65 per hour worked. Wages and salaries were 70.2% of that, and benefits were the other 29.8% ([Employer Costs for Employee Compensation](https://www.bls.gov/news.release/archives/ecec_09122025.htm)). On those averages an hour costs about 1.4 times the wage, before any overhead.

Your country and your company will differ. Take the real figures from your accountant, who is also the person to ask about payroll tax.

The calculation fits on one line.

Loaded hourly cost = (annual wage + employer taxes and benefits + overhead per person) ÷ hours actually worked in a year.

The words "actually worked" matter. A full-time year is 52 × 40 = 2,080 hours. Take off holidays and leave. With 5 weeks off, 1,880 hours remain, and the same annual cost is spread over fewer of them.

![Engraving of a set of nested brass weights standing in a wooden block](./2.webp)

One caution in the other direction. The loaded cost assumes a freed hour is worth what it costs. That holds when the person moves to other useful work, or when you avoid a hire. If the freed hours would dissolve into the day, be honest and use a lower figure.

## The automatable share

The share a system can take over is the number most often guessed high. Estimate it from cases, not from a description of the process.

Take 50 recent items. For each one, ask a single question: could this have been completed by following written rules, with no decision by a person? Sort the items into 2 piles, standard and exception.

Then weigh the piles by time, not by count. Exceptions take longer than standard items, so 70% of the items is usually less than 70% of the hours.

Three conditions stop the estimate from drifting upward. An item counts as standard only if all 3 hold.

- **The input** arrives in a consistent digital form. A web form is easy. A photo of a handwritten note is not.
- **The rules** are written down, or the person who does the job can write them on one page. A rule that lives in one head is not a rule yet.
- **The destination** accepts data from software. That needs an API, which is a door that lets one program send data to another, or at least a file import.

For rule-based work with documents and data entry, 60-80% is a realistic share. The rest stays with people as review and exceptions. If your estimate comes out above 80%, count the exceptions again.

Work that involves reading free text and deciding what to do with it is harder to place. An [AI agent](/blog/ai-agents-for-small-business) can take some of it, and the same sampling method tells you how much.

## Errors and waiting time

Two more measurements stay outside the formula. Both often matter more to the customer than the hours do.

**Errors.** During the log week, count every item that had to be corrected. Note how long each fix took and, where you can, what a missed error costs: a refund, a second delivery, an apology call. The error rate is corrected items ÷ all items.

**Waiting.** Work time and elapsed time are different things. An order that takes 4 minutes to enter can sit in an inbox for 3 hours first. From the arrival and finish times in your log, work out the average elapsed time per item.

![Engraving of a canal narrowboat waiting below a closed wooden lock gate](./3.webp)

Automation tends to remove more waiting than work. A system has no lunch break and no other tasks in its queue, so an item is picked up the moment it arrives.

Keep these 2 figures beside the payback number, not inside it. They are the tie-breakers when the payback is neither clearly good nor clearly bad.

## An example with made-up numbers

Take a wholesale company where 3 managers copy orders from email into the CRM. Asked how long it takes, they say about 10 hours a week each. The wage is $25 an hour, and everyone agrees that about 70% could be automated.

On the guessed numbers, the formula gives this.

- Hours saved: 3 × 10 × 4.33 × 0.7 = 90.93 hours a month.
- Money saved: 90.93 × $25 = $2,273 a month.
- A $6,000 system pays for itself in 2.6 months.

Then they measure for a week.

**Hours.** The CRM shows 300 orders entered. A timed sample of 50 contains 36 standard orders at 2.5 minutes each and 14 exceptions at 6 minutes each.

- The sample: 90 + 84 = 174 minutes for 50 orders, or 3.48 minutes on average.
- The week: 300 × 3.48 = 1,044 minutes, which is 17.4 hours for the team and 5.8 hours each.

**Hourly cost.** The annual wage is $25 × 2,080 = $52,000. Employer taxes and benefits add $15,600, and overhead per person adds $4,400. The total is $72,000, and divided by 1,880 hours worked that is $38.30 an hour.

**Share.** Of the 50 orders, 36 are standard, which is 72% by count. By time, the standard pile is 90 of 174 minutes, which is 52%.

![Engraving of a round grain sieve holding coarse kernels above a heap of fine grain](./4.webp)

Now the formula again, with measured inputs.

- Hours saved: 3 × 5.8 × 4.33 × 0.52 = 39.2 hours a month.
- Money saved: 39.2 × $38.30 = $1,501 a month.
- The same $6,000 system pays for itself in $6,000 ÷ $1,501 = 4.0 months.

The project is still a good candidate. But the payback is 4.0 months, not 2.6, and the reasons are now on the table.

The task takes each manager 5.8 hours a week, not 10. The hour costs $38.30, not $25. And only about half of the time is rule-following.

The gap between 5.8 and 10 is not anyone being careless. A task that interrupts the day 20 times feels much bigger than its minutes.

The log showed 2 more things that the formula ignores. Corrections were needed on 15 orders, at 12 minutes each, which is another 3 hours a week. And the average order waited 3 hours and 20 minutes before anyone opened it.

## What the measurement leaves out

One week is a sample. A seasonal business should repeat it in a busy month and in a slow one.

People can work a little differently when they know they are being timed. A count from the system and a stopwatch sample are less exposed to this than a diary.

The measurement says nothing about running costs. Hosting and AI usage come off the monthly saving when they are significant.

It also treats every hour as equal. An hour saved for the person who is your bottleneck is worth more than the loaded cost says. The formula gives a floor, not a ceiling.

## The decision rule

After the week you have real numbers. This is how I read them.

- Payback under a year: a good candidate. Move on to design.
- Payback over 2 years: automate something else first.
- Between 1 and 2 years: look at errors and waiting. If customers feel them, that can tip the decision.
- Total task time under 5 hours a week: a custom build rarely pays. Try an off-the-shelf tool, or leave the task alone.
- Automatable share under 40% by time: standardise the input first, then measure again.
- No 2 cases alike: the process is not ready. Write the rules before buying any software.

Measuring first is the cheap part of a project. In my own framework the first 3 steps, Discover, Identify and Design, happen before a line of code is written, and a week of logging covers most of the first 2. The audit on my [services page](/services) is the same exercise at company scale: a process map with the leaks marked, and an estimated cost and payback for each step.

## Common questions

### How long should I track time before automating a process?

One ordinary week is enough for a process that repeats weekly. Add a second week if the task has a month-end peak or a strong season.

### What is a fully loaded hourly rate?

It is what an hour of someone's work costs the company: wage plus employer taxes, benefits and overhead, divided by the hours actually worked. On the US averages above, wages are about 70% of pay and benefits together, so the loaded rate sits well above the contract rate.

### What percentage of a process can be automated?

For rule-based work with documents and data entry, 60-80% is realistic. Measure it by time on a sample of real cases, because exceptions take longer than standard items. In the example above, 72% of the orders were only 52% of the time.

### Do I need time-tracking software to measure a process?

No. A count from the system you already use, a stopwatch and a sheet of paper are enough for a week. Software earns its place only if you plan to keep measuring after the automation is live.

With the 4 numbers measured, the arithmetic takes a minute. Put them into the [payback calculator](/lab#roi) and see which side of a year you land on.
