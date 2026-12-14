---
title: "Outgrown your spreadsheets? The signs and what to move to"
description: "Seven signs a business has outgrown its spreadsheets, four ways out from a tidier sheet to an app of your own, and how to move without losing data."
date: 2026-12-13
tags: [Operations, Build]
keywords: ["outgrown spreadsheets", "replace Excel with a database", "Excel alternative for small business", "spreadsheet to app", "move from spreadsheets to a CRM", "when to stop using Excel"]
cover: ./cover.webp
coverAlt: "Engraving of a clerk on a tall stool at a high desk buried under open ledgers, with books in leaning towers and papers falling to the floor"
---

Almost every system I have built started as somebody's spreadsheet. That is a compliment to the spreadsheet. It let a company run a process before anyone knew exactly what the process was. The trouble starts later, when the sheet has become the system and nobody decided that it should.

This article lists the signs, the four ways out and how to move without losing data or the team's trust.

## Why spreadsheets win at the start

Everyone can open one, add a column in a second and build a report in an afternoon. There is no vendor, no training and no contract. For one person tracking one thing, a spreadsheet is the right tool, and I tell clients so.

The limits are not where most people look for them. An Excel sheet holds [1,048,576 rows by 16,384 columns](https://support.microsoft.com/en-us/excel/excel-specifications-and-limits). Google Sheets [doubled its limit](https://workspaceupdates.googleblog.com/2026/09/doubled-cell-limits-in-google-sheets-now-generally-available.html) in September 2026 to 20 million cells per file. Very few small companies come near those numbers. They hit the limits of people instead: several of them editing one file, copying between files and trusting formulas that only one of them understands.

## Seven signs you have outgrown it

1. **Nobody is sure which file is right.** "Clients_final_v3" sits in a mail attachment, and someone updated "Clients_final_v2" last week.
2. **One person understands the formulas.** When they are on holiday, nobody touches the sheet, or somebody does and breaks it.
3. **The same data is typed twice.** A new order goes into the orders tab, then into the invoice tab, then into the delivery schedule.
4. **The sheet is asked to do what it cannot.** Reminders, statuses with several steps, "tell me when this changes", different rights for different rows.
5. **People overwrite each other.** Version history exists, but nobody opens it until there is an argument.
6. **Sensitive data sits in a file anyone can forward.** Salaries, customer addresses or passport numbers in one tab, and the whole file is one download away.
7. **The weekly report is manual work.** Someone spends Monday morning copying ranges into a summary.

One sign is a nuisance. Three or more, and the spreadsheet is probably costing you more than a system would.

![Engraving of a tall stack of bound ledgers leaning to one side](./1.webp)

## The cost you do not see: errors

Spreadsheet errors are quiet. A formula that points one row off still returns a number, and the number looks plausible.

Raymond Panko of the University of Hawaii collected audits of real spreadsheets. In the audits from 1997 onwards, [49 of 54 spreadsheets](https://arxiv.org/pdf/0802.3457.pdf), or 91%, contained errors. In the laboratory experiments he reviewed, people made errors in at least 1% to 2% of the cells they built. At that rate a workbook with 1,000 formulas carries ten or more wrong ones.

The best-known case was a file format, not a formula. In autumn 2020 Public Health England left [15,841 positive COVID cases](https://www.itnews.com.au/news/file-format-fail-behind-englands-covid-case-underreporting-554318) out of its figures between 25 September and 2 October. Test results were loaded into the old .XLS format, which stops at 65,536 rows, and the cases past the limit were ignored.

Your sheet will never hold a national epidemic. It will hold an invoice that was never sent because its row was filtered out.

![Engraving of a quill and an inkwell beside an ink blot on a ruled sheet](./2.webp)

## Four ways out

| Way out | Fits when | Running cost | What you give up |
| --- | --- | --- | --- |
| A tidier spreadsheet | 1 to 3 people, one process, the trouble is structure | Nothing new | Still no reminders, no rights per row, no history you would trust |
| A no-code database | Up to about 15 people, a process that still changes, a need for forms and views | A price per user per month | Record limits per plan, a bill that grows with the team |
| Ready software for the job | The process is standard: sales, accounting, stock | A price per user per month | Your process bends to the tool |
| An app of your own | The process is your edge, or no tool fits without a side sheet | Hosting and maintenance | You pay for the build and need someone to look after it |

### A tidier spreadsheet

Often the cheapest fix is structure. One table per kind of thing (clients, orders, payments), one row per record, an ID in the first column, drop-down lists instead of free text, locked formula columns and one owner. Many sheets I see can live another year after a day of this.

### A no-code database

Tools such as Airtable look like a spreadsheet but keep records properly: links between tables, forms for input, a view for each role, a history for each record and simple automations. They suit a process that is still changing. Check the record limit of the plan and the price per seat as the team grows. Both decide the bill in the second year.

### Ready software

If your sheet holds a sales pipeline, buy a CRM. If it holds invoices, use accounting software. The question is how much of your process the tool covers. My method for answering it is in [build or buy](/blog/build-or-buy-software): every step the tool does not handle moves back into a spreadsheet next to it.

### An app of your own

A small database with forms, roles and reports, built around your process. It used to be the expensive option. With AI coding tools, a first version for one internal process takes weeks, not months, as long as someone experienced reviews the code (see [vibe coding for founders](/blog/vibe-coding-for-founders)). I made this choice for my own business, and the reasons are in [why this site runs on a CRM I built myself](/blog/building-my-own-crm).

Offices of the late 1800s made the same move. Bound ledgers gave way to card indexes and filing cabinets, where one record could be pulled out, corrected and filed back without copying the whole book. A database is the card index. The spreadsheet is still the ledger.

![Engraving of a wooden card-index cabinet with one drawer pulled out](./3.webp)

## How to choose

Five questions sort most cases:

1. **How many people edit the data each week?** One to three: tidy the sheet. More: move.
2. **Is the process standard?** A sales pipeline, bookkeeping or a stock list: buy. Your own way of quoting or scheduling: a no-code database or your own app.
3. **Does it need to talk to other systems?** The website form, email, accounting, a messenger. Check the integrations before anything else.
4. **What does one error cost?** A typo in an internal list costs little. A wrong price on an invoice can cost a customer. The higher the cost, the more you need validation and rights.
5. **Who will own it?** Every system needs one person on your side who decides what changes.

## Moving without losing data

1. **Freeze the structure.** For the weeks of the move, nobody adds columns.
2. **Clean a copy.** Remove duplicates, put dates and phone numbers into one format, split cells that hold two things, such as "John, 555-0100".
3. **Map columns to fields.** One line per column: where it goes, what type it is and who fills it in. Columns nobody can explain are usually dead.
4. **Import and compare.** Load the copy, then check counts and totals against the sheet: the number of clients, the sum of open invoices.
5. **Run both for two weeks.** New records go into the new system, and the sheet stays open for reading. Compare the weekly report from both.
6. **Switch off editing.** Make the sheet read-only and keep it as an archive. A sheet that can still be edited will be.

Most moves fail at step 6, not at step 4.

![Engraving of three old keys on an iron ring](./4.webp)

## An example with made-up numbers

An installation company with 9 people runs its jobs in a shared Google Sheet. Three coordinators each spend 5 hours a week copying job details between the jobs tab, the invoice tab and the crew schedule, and checking each other's changes. About twice a month a job is missed or invoiced late, and the owner puts the cost of each at $300.

The cost today: 3 × 5 × 4.33 = 64.95 hours a month. At $30 an hour that is $1,948.50. The errors add 2 × $300 = $600. Together: $2,548.50 a month.

**Option one: a no-code database** at an assumed $25 per user per month for 9 users, $225 a month, plus 40 hours of setup by a coordinator. It removes the copying but not all the checking: say 60% of the hours and half the errors. The saving is 64.95 × 0.6 × $30 = $1,169.10, plus $300 in errors, minus $225: $1,244.10 a month. The 40 hours of setup cost 40 × $30 = $1,200 and pay back within the first month.

**Option two: an app of their own** for $9,000, with $100 a month for hosting and maintenance. It removes the copying, sends invoices to the accounting tool and warns about clashes in the schedule: say 80% of the hours and 90% of the errors. The saving is 64.95 × 0.8 × $30 = $1,558.80, plus $540 in errors, minus $100: $1,998.80 a month. The payback is 9,000 ÷ 1,998.80 = 4.5 months.

Over three years option one saves 36 × $1,244.10 − $1,200 = $43,587.60, and option two saves 36 × $1,998.80 − $9,000 = $62,956.80.

The gap comes from the share of the work each option removes, and that share is an estimate in both cases. Before choosing, find out which part of the 65 hours is copying and which is checking. The method is in [how to measure a process before you automate it](/blog/measure-process-before-automation).

## What a new system will not fix

- **A process nobody agreed on.** Move a muddle into a database and you get a structured muddle.
- **Missing discipline.** If the coordinators did not update the sheet, they will not update the app.
- **The side sheet.** If the new system lacks a field people need, a spreadsheet appears next to it within a month. Ask for that sheet and add the field.

## A rule for moving

Move when at least three of the seven signs are true and more than two people edit the data each week. If only one or two signs are true, tidy the sheet first. Leave it alone if it is one person's tool and nothing in it drives money or customers.

## Common questions

### When should a small business stop using Excel?

When several people share the sheet and it drives money or customers: invoices, bookings, stock. The row limit is rarely the reason. Versions, copying and errors are.

### What is the best alternative to spreadsheets for a small business?

For a standard process, ready software built for it, such as a CRM or an accounting tool. For a process that still changes, a no-code database. For a process that is your edge, an app of your own. A tidier spreadsheet is the right answer more often than vendors admit.

### Can I turn my spreadsheet into an app?

Yes. A sheet is a good specification: its columns are the fields, its tabs are the tables and its colours are usually the statuses. A first version of an internal app for one process takes weeks. Keep the sheet read-only during the move so the two never drift apart.

### How long does it take to move from spreadsheets to a database?

For one process with a few thousand rows, plan a week to clean and map the data, a few days to import and two weeks of running both. The import is quick. Agreeing on what each column means takes the time.

## The next step

The [payback calculator](/lab#roi) in the Lab turns "three people, five hours a week" into money in a minute. If the sheet is one leak among several, the [Hours-Back Audit](/audit) maps them all and puts a price on each fix.
