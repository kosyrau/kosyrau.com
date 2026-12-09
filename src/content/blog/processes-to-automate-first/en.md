---
title: "Twelve processes to automate first in a service business"
description: "A ranked list of 12 processes a small service company can automate, what stays manual in each, and how to order your own list by payback."
date: 2026-06-12
tags: [Automation, ROI]
keywords: ["what to automate first", "business processes to automate", "small business automation ideas", "service business automation", "automation priorities"]
cover: ./cover.webp
coverAlt: "Engraving of a row of windmills along a canal dyke under an open sky"
---

Most small service companies know they should automate something and stall on the question of what. Here is the order I would work in: 12 processes, what the automation does in each, what stays with a person, and a formula for re-ranking the list for your own company.

## How the list is ranked

The order follows 4 tests.

1. **Frequency.** The task happens many times a week, so small savings add up.
2. **Rules.** A new employee could do it from a one-page instruction.
3. **Cost of delay.** A slow or missed step loses money as well as time.
4. **Effort.** It can be built with tools you already own.

A process that passes all 4 goes to the top. That is why the list starts where money enters the company, with new enquiries, and ends with internal reporting.

Effort comes in 3 sizes. Small means hours to 2 days of setup in a tool such as n8n, Make or Zapier. Medium means 3 to 10 working days. Large means 2 to 4 weeks, usually because documents or several systems are involved.

These are my working estimates for a company that already has a CRM and a shared inbox. Your tools will move them.

| # | Process | What the automation does | What stays manual | Effort |
|---|---|---|---|---|
| 1 | Lead capture to CRM | Turns every form, email and message into a deal with its source | Qualifying the lead | Small |
| 2 | First reply | Sends an acknowledgement in minutes and assigns an owner | The real answer and the call | Small |
| 3 | Follow-ups | Creates a task when a deal goes quiet | What to say, when to stop | Small |
| 4 | Appointment scheduling | Offers free slots, books the calendar, sends reminders | Exceptions and reshuffles | Small |
| 5 | Quotes from templates | Fills a template from the deal and a price list | Pricing judgement, approval | Medium |
| 6 | Invoices | Creates the invoice from the accepted quote, chases late payment | Disputes, write-offs | Medium |
| 7 | Review requests | Asks every customer once the job is closed | Replying to reviews | Small |
| 8 | Onboarding emails | Sends the welcome, the checklist and the next steps | The kick-off call | Small |
| 9 | Document data entry | Reads PDFs and scans into fields | Review of doubtful fields | Large |
| 10 | Inbox triage | Labels and routes incoming mail, drafts routine replies | Anything sensitive, pressing send | Medium |
| 11 | Call notes | Turns a call into a summary and tasks in the CRM | Checking the summary | Medium |
| 12 | Weekly reports | Collects the numbers into one page every Monday | Reading it and deciding | Medium |

Read the table as a default order, not a law. A company that sends 5 quotes a month and receives 300 documents will rank them differently, and the formula further down settles such cases.

## Leads: capture, first reply and follow-ups

The first 3 belong together, because each one protects revenue you have already paid to attract.

Lead capture means that no enquiry depends on someone copying it. A form submission, an email to the sales address and a chat message each create a deal in the CRM, with the source recorded. This site works that way: enquiries from the form and payments from PayPal arrive as deals in the CRM I built for it.

![Engraving of a brass shop doorbell on a curved spring above a door](./1.webp)

The first reply is an acknowledgement, sent within minutes, that says who will answer and when. The real answer still comes from a person. Why the minutes matter is the subject of [speed to lead](/blog/speed-to-lead).

Follow-ups are the cheapest of the 3. A rule watches for deals with no activity for a set number of days and creates a task for the owner. The CRM on this site has the simplest version of such a rule: when a deal enters a stage, a task appears. The person still decides what to write and when a lead is dead.

One prerequisite sits under all 3: a single place where deals live. If enquiries are spread across 2 inboxes, a spreadsheet and somebody's phone, choose that place first. A simple CRM is enough.

## Money: scheduling, quotes and invoices

Scheduling comes fourth because it removes a whole email thread from every booking. A booking page shows free slots from the calendar, the customer picks one, and reminders go out before the visit. People step in when a job needs 2 crews or a slot has to move.

Quotes take longer to build because they need your price list in a structured form. Once that exists, a quote for a standard job is a template filled from the deal: customer, scope, quantities, prices. I would keep a human approval before anything with a price leaves the building.

![Engraving of an open cash box beside a receipt spike and a dip pen](./2.webp)

Invoices follow from quotes. The accepted quote becomes the invoice without retyping, and polite reminders go out on a schedule when payment is late. Disputes and write-offs stay with a person. An invoice also has to follow the accounting and tax rules of your country, so check the layout with your accountant once.

## Customers after the sale: reviews, onboarding and documents

Review requests are small and steady. When a job is marked as done, the customer gets one message with a direct link. Send it to every customer in the same way: Google's [policy on reviews](https://support.google.com/contributionpolicy/answer/7400114) does not allow incentives, and it does not allow asking only the customers you expect to be happy.

Onboarding emails turn a signed contract into a sequence: a welcome, what you need from the customer, what happens in week 1. Writing the sequence once is most of the work. Keep it to 3 or 4 messages, each with one request.

Document data entry is the first item on the list where rules alone are not enough and AI is needed. A model reads the PDF or the scan, fills the fields, and marks the ones it is unsure about for a person to check. It sits ninth because it takes the most effort, not because it saves the least. In a company that lives on paperwork it may deserve first place.

I run a certification centre, Belcert BY, where document preparation is automated with AI, and I use it myself. The method is described in [AI document processing](/blog/ai-document-processing).

## Attention: inbox triage, call notes and weekly reports

The last 3 save attention more than hours, which makes their payback harder to prove.

Inbox triage sorts incoming mail into a few labels, routes each message to the right person and drafts replies to routine questions. A person sends the reply. I would not let a system send by itself from a shared inbox until its drafts have been right for weeks.

![Engraving of a wooden rack of pigeonholes with a hand bell on top](./3.webp)

Call notes turn a recorded call into a short summary, the agreed next steps and tasks in the CRM. The person who took the call checks the summary. Recording calls has consent rules that differ by country and state, so check yours before you switch it on.

The weekly report pulls the same numbers from the same places every Monday: new leads, quotes sent, jobs done, invoices overdue. It is last because nobody loses a customer when the report is late. It is still worth having, since it shows whether the other 11 are working.

## Your own order with the payback formula

My order is a default. Yours depends on where your hours go, and one formula sorts that out. It comes from [how to calculate the payback of automation](/blog/automation-payback):

- Hours saved per month = people × hours per week × 4.33 × automatable share.
- Money saved per month = hours saved × hourly cost.
- Payback period = cost to build ÷ money saved per month.

For the share, 60 to 80% is realistic for rule-based work. The rest stays with people as review and exceptions.

If you do not know your hours yet, start with the checklist "Where the hours go" in [the Lab](/lab). It lists 10 places where small teams lose time to manual work, and it is a quick way to find your candidates.

## An example with made-up numbers

Take a made-up landscaping company with 9 staff. The owner picks 4 candidates and fills in the formula for each.

| Process | People × hours a week | Share | Hours saved a month | Hourly cost | Saved a month | Cost to build | Payback |
|---|---|---|---|---|---|---|---|
| Lead capture and first reply | 2 × 4 | 80% | 27.7 | $30 | $831 | $1,500 | 1.8 months |
| Quotes from templates | 1 × 8 | 60% | 20.8 | $45 | $936 | $4,000 | 4.3 months |
| Weekly report | 1 × 2 | 80% | 6.9 | $60 | $414 | $3,000 | 7.2 months |
| Call notes | 3 × 1 | 70% | 9.1 | $30 | $273 | $3,500 | 12.8 months |

The first row, worked through: 2 × 4 × 4.33 × 0.8 = 27.7 hours. 27.7 × $30 = $831. $1,500 ÷ $831 = 1.8 months.

Lead capture pays back first, quotes second and the report third. Call notes take over a year, so they wait.

![Engraving of a wooden abacus beside a short stack of coins](./4.webp)

Notice that quotes save the most money each month and still come second, because they cost more to build. Ranking by monthly saving alone would have put the most expensive project first.

## What the list leaves out

The formula counts hours and nothing else. It does not count the enquiry you win because the reply came in 5 minutes, or the customer you keep because the invoice was right. That is one reason lead capture sits first on my list even where the hours are small.

The list also assumes the process works. Automating a broken process gives you the same faults, faster. And some work should stay manual on purpose: I keep a separate list of [processes I would not automate](/blog/processes-not-to-automate).

Running costs are missing too. Subscriptions and AI usage come off the monthly saving, and every automation needs someone who notices when it stops.

## A decision rule

Pick one process. If its payback is under a year and it passes the 4 tests, build it, run it for a month, and only then pick the next. If the payback is over 2 years, automate something else first.

Do not start 3 at once. Each one changes how people work, and a team absorbs one change at a time better than several.

## Common questions

### What should a small business automate first?

Start with the path of a new enquiry: capture into the CRM, an instant first reply and a follow-up rule. It is cheap to build, it happens every day, and a missed step costs a sale. Then let the payback formula order the rest.

### How much does it cost to automate a business process?

It ranges from a few hours of setup in a tool you already pay for to several weeks of custom work. My own fixed-price Automation Sprint, which automates one process end to end in 2 to 4 weeks, starts at $3,500 at the time of writing. Compare any price with the monthly saving from the formula before you agree to it.

### Which tasks should not be automated?

Work that depends on judgement, trust or a relationship: a difficult conversation, a final price on an unusual job, a decision to refuse a customer. Rare tasks also fail the test, since the build costs more than the hours it saves.

### Do I need AI for this, or are simple rules enough?

Most of the list needs only rules: when this happens, do that. AI earns its place where the input is messy text, such as documents, emails and calls. Use the simpler tool whenever it does the job.

Put your own numbers for the top candidate into the [payback calculator](/lab#roi) and see which side of a year it lands on.
