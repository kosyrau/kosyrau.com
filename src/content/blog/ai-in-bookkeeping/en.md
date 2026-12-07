---
title: "AI in bookkeeping: what to hand over and what to keep"
description: "Which bookkeeping tasks AI can take over, which must stay with a person, how a review queue works and what to check before trusting a product."
date: 2026-06-28
tags: [Documents, Automation]
keywords: ["AI bookkeeping", "AI in accounting", "automated bookkeeping", "AI invoice processing", "bank transaction matching", "accounting automation"]
cover: ./cover.webp
coverAlt: "Engraving of a counting house with a row of high desks and an iron safe"
---

Bookkeeping is mostly rules, which makes it a good candidate for AI, and partly judgement, which makes it a risky one. This article draws the line between the 2: what to hand over, what to keep, how the handover is supervised, and what to check in a product before you trust it with your books. It is not accounting advice. Rules differ by country, so confirm the details with your accountant.

## Two kinds of work in one job

A bookkeeper's week contains 2 very different kinds of work.

The first is transcription. A supplier invoice arrives, and someone copies the supplier, the date, the amounts and the tax into the accounting system. A payment appears on the bank statement, and someone finds the invoice it settles. The answer already exists on the page, and the work is moving it.

The second is judgement: whether a laptop is an expense or an asset, whether a payment belongs to this year, whether a cost can be deducted at all. Here the answer is not on the page. It comes from rules, experience and, in the end, a person who signs.

A 19th-century counting house had the same split. Clerks copied entries all day, and one head bookkeeper answered for the books. AI changes who does the copying. It does not change who answers.

I am building [Accountant AI](/work/accountant-ai), a platform that automates bookkeeping for companies in Belarus: source documents, bank transactions, reports and taxes. It is in development, so what follows is how I think about the problem, not a report of results.

## What to hand over

Five tasks are rule-based enough to hand to a system, each with a check that stays human.

| Task | What the system does | What a person still checks |
|---|---|---|
| Reading source documents | Pulls supplier, date, amounts, tax and line items from PDFs and scans | Fields the system marked as doubtful |
| Matching bank transactions | Pairs each payment with its invoice or a known recurring cost | Payments with no match or several candidates |
| Coding entries | Proposes the account and tax treatment from past entries and rules | New suppliers, unusual purchases |
| Reminders | Chases missing documents and overdue invoices on a schedule | The tone with important customers |
| Draft reports | Prepares the period's figures and flags odd movements | Every number before it leaves the company |

Reading documents is the most mature of the 5. A model turns a PDF or a photo into fields, and a good one tells you how sure it is about each field. I cover the technique in [AI document processing](/blog/ai-document-processing).

Matching is arithmetic plus patience. Amount, date, reference and counterparty either line up or they do not. Many accounting packages already do part of this with fixed rules: QuickBooks Online, for example, has [bank rules](https://quickbooks.intuit.com/learn-support/en-us/banking/how-to-set-and-use-banking-rules-for-downloaded-transactions/00/262188) that categorise recurring transactions. AI extends the same idea to cases a fixed rule misses, such as one payment that settles 3 invoices.

![Engraving of a cast-iron copying press with a screw handle and a bound book](./1.webp)

Coding means choosing the account and the tax treatment for each entry. Most of a company's entries repeat: the same suppliers, the same kinds of purchase. A system that proposes the code from history will be right on the repeats, and it should say so when it meets something new.

Reminders and draft reports need the least intelligence and still save real time. Another product of mine, [Vernu](/work/vernu), is built around one such narrow job: tracking whether signed accounting documents have come back, and reminding counterparties when they have not. It is also in development.

A draft report is useful because it is a draft. It is ready as soon as the period's entries are in, and a person can spend their time questioning the odd figures instead of assembling the ordinary ones.

## What to keep

Four things stay with a person, and no product should claim otherwise.

**Judgement on new situations.** The first time a kind of transaction appears, somebody has to decide how it is treated. After that the system can repeat the decision.

**Tax positions.** Whether a cost is deductible, which regime applies, how to treat a cross-border service: these decisions have legal consequences, and the rules change. A system can show the relevant rule. A qualified person takes the position.

**Sign-off.** Closing a period and filing a report is a statement that the figures are right. That statement needs a name.

**Responsibility.** If the figures are wrong, the consequences land on the company and on the people the law names, not on the software. Whatever a product does, the duty to keep correct books stays where the law puts it.

![Engraving of a wax seal stamp and sealing wax beside a folded ribboned document](./2.webp)

A useful test for any single task: ask whether a mistake could be found by comparing the entry with a document. If it could, the task can be handed over under review. If finding the mistake needs knowledge of the law or of the business, keep it.

## How a review queue works

The handover is safe only if doubtful items reach a person. The mechanism is called a review queue, and it is simple.

1. The system processes every document and gives each field a confidence score, a number that says how sure it is.
2. Items above a threshold you set go straight through as drafts.
3. Items below it, and anything that breaks a rule, wait in a queue with the reason shown: new supplier, total not equal to the sum of the lines, possible duplicate.
4. A person opens each queued item with the original document beside the fields, corrects or approves it, and moves on.
5. Corrections are remembered, so the same supplier does not land in the queue next month.
6. A sample of the items that went straight through is checked too, to catch confident mistakes.

Step 6 is the one people skip. A system can be wrong and sure at the same time, and only sampling finds that.

The threshold is a dial, not a fact. Set it strict at the start, so that most items are reviewed, and loosen it as the error count in the sample stays low. The wider principle, that a realistic share of rule-based work is automated and the rest stays with people, is in [the 60-80% rule](/blog/human-in-the-loop).

## What to check in a product before trusting it

A demo shows the product on its best day. These 8 points show how it behaves on yours.

- It shows the original document next to every extracted field.
- It says why an item is in the queue, and how sure it is about the rest.
- Every change is logged: who or what changed which entry, and when.
- Closed periods are locked, and the system cannot post into them.
- It handles your country's rules, chart of accounts and report formats. A product built for one tax system does not transfer to another.
- You can export all your data in a usable format.
- You know where the data is stored, who can read it and whether it is used to train models.
- It can be tested on a past month of your own documents before you commit.

The last point is the real test.

![Engraving of two wicker baskets side by side, one full of rolled papers](./3.webp)

Run one closed month through the product and compare its entries with the ones your bookkeeper made. Count 3 things: how many items went straight through, how many of those were wrong, and how long the queue took to clear.

## A careful first 3 months

Trust is built in stages, and a quarter is a reasonable length for it.

1. **Month 1: in parallel.** The system processes every document while the bookkeeper works as before. At month end, compare the 2 sets of entries line by line.
2. **Month 2: drafts.** The system's entries become the starting point, and a person reviews every one of them.
3. **Month 3: sampling.** Items above the threshold go through with a 10% sample, and only the queue gets full attention.

Tell the bookkeeper early what changes in the job. The person who used to type now reviews, and knows better than anyone where the old process hid its exceptions. Their corrections are what the system learns from.

One caution: do not replace the accounting system and add AI in the same quarter. If the numbers disagree, you will not know which change caused it.

## An example with made-up numbers

Take a made-up wholesale company with 400 supplier invoices a month and a bookkeeper who spends 20 hours a week on entry and matching.

The queue first. Say the system is confident about 85% of invoices: 400 × 0.85 = 340 go straight through and 60 wait for review. At 2 minutes each, the queue takes 60 × 2 = 120 minutes.

A 10% sample of the rest is 34 invoices at 1 minute each, or 34 minutes. Review comes to 154 minutes a month, a little over 2.5 hours.

By hand, at 4 minutes an invoice, the same 400 take 1,600 minutes, or about 27 hours.

Now the payback, with the formula from [how to calculate the payback of automation](/blog/automation-payback). Assume the bookkeeper's time costs $30 an hour and 70% of the entry and matching work can be automated.

- Hours saved: 1 × 20 × 4.33 × 0.7 = 60.6 hours a month.
- Money saved: 60.6 × $30 = $1,818 a month.
- Less a running cost of $250 a month: $1,568.
- A one-off setup cost of $3,000 pays back in $3,000 ÷ $1,568 = 1.9 months.

The bookkeeper does not disappear in this example. About 60 hours a month move from typing to checking, chasing and month-end work.

## What AI cannot do here

It cannot process a document it never received. Missing paperwork is a hole no model can fill.

It cannot know what it was not told. A verbal agreement, a deal that changes mid-year, an owner's private purchase on the company card: these need a person who knows the business.

![Engraving of a heavy iron strongbox with a key in the lock](./4.webp)

It can be confidently wrong. A language model sometimes produces a plausible value that is not on the page, which is why every figure must trace back to a source document.

And it cannot keep up with rule changes by itself. Someone must own the job of updating rules, rates and report forms when the law changes.

## A decision rule

Hand over a task when it is high-volume, repeats from month to month, and every result can be checked against a source document. Start with document reading and bank matching, and keep the queue threshold strict for the first 3 months.

Keep a task when it sets a tax position, closes a period, or happens for the first time.

If a product cannot show the source next to the figure, or cannot be tested on your own past month, do not hand it anything.

## Common questions

### Can AI replace a bookkeeper or an accountant?

No. It can take over most of the typing and matching, which changes the job from entering data to checking it. Judgement, tax positions and sign-off stay with a qualified person, and so does legal responsibility.

### Is AI bookkeeping accurate enough to trust?

On clean, repeating documents it can be very accurate, and on unusual ones it will make mistakes. Accuracy on your own documents is the only figure that matters, so test a past month and count the errors. Trust comes from the review queue and the sampling, not from the model alone.

### Which bookkeeping tasks should be automated first?

Reading supplier invoices and matching bank transactions. Both are high-volume and easy to verify against the original. Reminders for missing documents are a cheap third.

### Is it safe to give financial documents to an AI system?

It depends on the product and on your obligations. Ask where the data is stored, who can access it, whether it is used to train models and how it is deleted. If you handle other people's data, check what your local privacy rules require first.

You can try document reading yourself in the document reader demo in [the Lab](/lab).
