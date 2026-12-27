---
title: "The 60-80% rule: what stays with people after automation"
description: "Plan the human part of an automation: who reviews, how the hand-off works, how many hours remain and why aiming for 100% costs more than it saves."
date: 2026-04-19
tags: [Automation, AI agents]
keywords: ["human in the loop", "human-in-the-loop automation", "how much of a process can be automated", "AI review queue", "confidence threshold", "automation exceptions"]
cover: ./cover.webp
coverAlt: "Engraving of a watermill beside a stream with the miller inspecting flour at the door"
---

A realistic automation takes over 60 to 80% of a rule-based task. The rest stays with people as review and exceptions, and most plans forget to design that part. This article shows where the number comes from, how to build the hand-off and how to count the hours that remain.

## Where the 60-80% comes from

Any routine task is a mix of cases. Most are clean: the document has every field, the customer is known, the amounts add up. A minority are not: a page is missing, the supplier changed its template, two rules contradict each other.

The clean cases are cheap to automate, because one rule covers thousands of them. The messy cases are expensive, because each kind needs its own rule, and there are many kinds, each of them rare.

A made-up illustration: of 1,000 supplier invoices, 700 come from 20 regular suppliers whose layouts never change. The other 300 come from 150 suppliers who send 2 each. The first group needs 20 rules. The second would need 150.

That is why I use 60 to 80% as the automatable share for rule-based work with documents and data entry in [the payback formula](/blog/automation-payback). It is a planning range, not a promise. [Measuring the process first](/blog/measure-process-before-automation) tells you where in the range you are.

## What stays with people

Picture a sieve. Pour a month's work through it, and the fine, regular grains fall through to the machine. What stays on top is coarse and different every time. You can make the holes bigger, but then stones get into the flour.

![Engraving of a round wooden sieve holding coarse grains above a heap of fine flour](./1.webp)

Four kinds of work stay on top, and they are different jobs.

| What stays | What it is | Example |
|---|---|---|
| Review | Checking output the system is unsure about | A total that does not match the line items |
| Exceptions | Cases the system declines | A document type it has never seen |
| Decisions with consequences | Steps where a mistake costs money, trust or a legal problem | Approving a refund, signing a declaration |
| Ownership | Watching the numbers and updating the rules | A supplier changes its invoice template |

The fourth row is the one most plans miss. An automation is a small machine that someone has to look after. Without an owner it drifts out of step with the business around it.

I run a certification centre, [Belcert BY](/work/belcert). AI prepares the documents there, and I use it myself. For work of that kind my rule is simple: the machine prepares, and a person answers for the result.

## Confidence thresholds

The hand-off starts with a decision the system makes on every case: let it through, or send it to a person. A threshold is the line between the two.

Many AI tools return a confidence score, a number that says how sure the model claims to be. Do not rely on it alone. Build the threshold from checks you can verify:

- every required field is present;
- the numbers add up: line items equal the total, dates are in order;
- the record matches something you already know, such as a customer, an order or a contract;
- the case is of a type the system has handled before.

A case that passes every check goes through. A case that fails any one of them goes to review, with the failed check named.

![Engraving of a round brass pressure gauge with an unmarked dial above a hand valve](./2.webp)

Start strict. In the first weeks, send more to review than seems necessary. Loosen the threshold one check at a time, and only when the review record shows that a check never catches anything.

## The review queue

A review queue is the list of cases waiting for a person. Its design decides whether a review takes 30 seconds or 10 minutes.

Show the source and the result side by side: the scanned invoice on the left, the extracted fields on the right, the doubtful field highlighted. The reviewer should confirm or correct, not redo. [AI document processing: turning PDFs and scans into clean data](/blog/ai-document-processing) follows the whole pipeline, from scan to accounting entry.

Record every correction and its reason. After the saved hours, that record is the most valuable thing the automation produces. It tells you which rule to add next and which threshold to move.

Give the queue an owner and a time limit. "Reviewed within 4 working hours" is a rule. "Someone will look at it" is how invoices get paid late.

Review in batches where the time limit allows. Clearing 20 cases in one sitting, twice a day, costs less attention than 40 separate interruptions.

## Sampling

Cases that pass automatically still need a look, because a system can be confidently wrong. Sampling means a person checks a random few of the cases nobody flagged.

A small sample tells you a lot. Suppose the true error rate were 1%. The chance of drawing 300 passed cases in a row with no error would then be 0.99 multiplied by itself 300 times, which is about 5%. So 300 clean samples are good evidence that the error rate is below 1%.

Sample more at the start and after every change: a new document type, a new supplier, a model update. Sample less once the numbers are stable, but never stop.

![Engraving of a jeweller's loupe and tweezers beside a small tray of watch gears](./3.webp)

Sampling has a second use. People who only meet the hard cases lose their feel for the ordinary ones. Lisanne Bainbridge described this in 1983 in a paper called [Ironies of automation](https://doi.org/10.1016/0005-1098%2883%2990046-8): the operator is left with the tasks the designer could not automate, and gets less practice at the skills those tasks need. Regular sampling keeps the reviewer in practice.

## Escalation

Escalation is what happens when the reviewer is not sure either. It needs three things written down in advance: a named person for each kind of problem, a time limit, and what happens to the case while it waits.

Insist on the third. While a case waits, the system holds it. It does not guess, and it does not send a half-right result to the customer to keep the numbers looking good.

If a customer is waiting, tell them that a person is looking at the case and when they will hear back. A delay that was announced is easier to forgive than silence.

## The human work in the payback sum

The usual mistake is to count the automated share as if the rest cost nothing extra. Here is an example with made-up numbers that counts both sides.

3 people each spend 10 hours a week entering supplier documents: 3 × 10 × 4.33 = 129.9, call it 130 hours a month. At 10 minutes per document that is 780 documents. Their time costs $25 an hour.

After automation, the 780 documents split 3 ways:

- **60% pass automatically: 468 documents.** A 10% sample is checked at 2 minutes each: 47 × 2 = 94 minutes, or 1.6 hours.
- **30% go to review: 234 documents.** At 4 minutes each, with source and result side by side, that is 936 minutes, or 15.6 hours.
- **10% are exceptions done by hand: 78 documents.** These are the hard ones, at 12 minutes each: 936 minutes, or 15.6 hours.

Add 4 hours a month for the owner who reads the logs and updates the rules.

Human work after automation: 1.6 + 15.6 + 15.6 + 4 = 36.8 hours a month. Hours saved: 130 − 36.8 = 93.2, which is 72% of the original. Note that 60% of the cases passing automatically and 72% of the hours saved are two different numbers. The formula needs the second.

In money, 93.2 × $25 = $2,330 a month. Say the system costs $8,000 to build and $150 a month to run. The net saving is $2,180 a month, and the payback period is $8,000 ÷ $2,180 = 3.7 months.

A plan that assumed 100% would have promised $3,250 a month and a payback of 2.5 months. It would also have scheduled nobody for the 36.8 hours, about 8.5 hours a week, that still need a person.

## The price of aiming for 100%

Aiming for full automation creates four problems.

The build never ends. The first 70% of cases took a few rules. Each further percent takes a new rule for a rarer case, so the cost per case climbs while the saving per case stays the same.

![Engraving of a wooden ladder against a brick wall, ending short of the top](./4.webp)

The system starts to guess. With no route to a person, a case that fits no rule still has to go somewhere, so it is forced into the nearest one. These errors are silent. They can surface weeks later as a customer complaint or a wrong payment.

People stop looking. When a system is right most of the time, reviewers begin to approve without reading. The effect is familiar enough that the EU's AI Act names it: [Article 14](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14) asks that the people overseeing high-risk AI systems stay aware of "automation bias", the tendency to over-rely on the output.

Nobody owns the leftovers. The exceptions still happen, but since the plan said there would be none, they fall on whoever is nearest, at the worst moment.

A system designed for 70% with a good hand-off beats a system designed for 100% with none.

## What the rule cannot tell you

The range is for rule-based work with documents and data entry. Other work lands elsewhere. A fully structured task, such as copying web orders into an accounting system, can go well above the range. A task built on judgement may fall far below it and may not be worth automating at all, as I argue in [Processes I would not automate](/blog/processes-not-to-automate).

The share is not fixed either. A system that starts at 60% can climb as the review record shows which rules to add. Plan on the starting number and treat the rest as a bonus.

The rule says nothing about the law. In some fields a person must make or confirm the decision, whatever the system can do. Check the current rules for your industry or ask a professional.

And it is a rule about tasks, not jobs. Taking 70% of the hours out of one task does not remove 70% of a person. It changes what that person does on Tuesday afternoon.

## The decision rule

Automate a task when you can write three things on one page: who reviews, how long a case may wait, and what the system does when it is not sure.

If you cannot name the reviewer, you are not ready, however good the technology.

Raise the automated share on evidence only: a check that caught nothing in a month, or 300 clean samples in a row. Never raise it because the queue is annoying.

## Common questions

### What does human in the loop mean?

It means a person checks, corrects or approves the work of an automated system at defined points, instead of the system running entirely alone. In practice it is a review queue for uncertain cases, random checks on the rest and a named person for problems.

### How much of a job can AI automate?

Count tasks, not jobs. For rule-based tasks with documents and data entry, plan for 60 to 80% of the hours, with the rest staying as review and exceptions. Measure your own process before you trust any general figure. The same count helps before a job ad: [an AI employee or a new hire](/blog/ai-employee-or-new-hire).

### Does human review cancel out the savings from automation?

Not if the review is designed well. Confirming a prepared result takes a fraction of the time of doing the work from scratch, so most of the hours are still saved even when a third of the cases are reviewed. The saving disappears only when reviewers have to redo the work.

### When can I remove the review step?

Loosen it one check at a time, when the record shows that a check has stopped catching errors. Keep random sampling permanently, even at a low rate. It is your only view of the cases nobody flagged.

## The next step

When you run your own numbers in the [payback calculator](/lab#roi), set the automatable share to 70%, not 100%.
