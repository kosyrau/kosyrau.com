---
title: "AI for HR paperwork: where a person must still check"
description: "Split HR documents between AI and people: what a system can draft and calculate, the three things a person must check, and how to build the check in."
date: 2026-10-06
tags: [Documents, Automation]
keywords: ["AI for HR documents", "HR document automation", "AI HR assistant", "employment document generator", "labour law AI assistant"]
cover: ./cover.webp
coverAlt: "Engraving of a registry office with tall pigeonhole shelves, a ladder and a clerk"
---

HR paperwork is repetitive and regulated at once: the same contracts, orders and notices, each with a date or a clause that is expensive to get wrong. AI can prepare most of it, and a person still has to check three things. This article shows which three, and how to build the check into the process so that it does not depend on anyone's memory.

## A good candidate with a legal edge

Most HR documents are built the same way. There is a template, a set of facts about one person and a rule from the labour code or an internal policy. An employment contract, an order granting leave, a notice of changed working conditions: each is a form filled with names, dates, amounts and one or two clauses chosen by rule.

That makes the work a good candidate for automation. It is frequent, it follows rules, and the inputs already sit in an HR system or a spreadsheet.

It is also risky, for two reasons. The documents have legal force, so a wrong date or a missing clause can end in a dispute or a fine. And the law changes, so a document that was right in spring can be wrong in autumn.

The way through is to split the work. The machine prepares, and a person checks and signs.

## Three jobs AI does well

**Drafts from a template and data.** Given a template and the facts, an AI system fills the document, picks the clause that matches the case and keeps the wording consistent across hundreds of files. It does the copying a person would otherwise do by hand, and it does not skip a field on a Friday afternoon.

**Answers with a citation.** An HR specialist asks a question in plain words: how much notice a change of schedule needs, or whether a certain allowance applies. A well-built assistant first searches a library of regulations for the passages that match, then writes the answer from those passages and shows which article it used. This approach is called RAG, retrieval-augmented generation, and I compared it with the alternatives in [RAG, fine-tuning or a long prompt](/blog/rag-vs-fine-tuning).

The citation is the point. An answer without a source has to be researched again from the start. An answer with a source has only to be opened and read.

![Engraving of an iron letter copying press with a screw handle and a stack of paper](./1.webp)

**Calculators.** Leave days, notice periods, length of service and deadlines are arithmetic with fixed rules. They should be ordinary code, the same every time, and the language model should not do the counting. A model asked to count working days will always produce a confident number, and confidence is not a calendar. Its part is to collect the inputs in plain language and explain the result.

These three jobs are the core of [КадроВед AI](/work/kadroved), an HR assistant I built for labour law and HR records in Belarus. It answers from regulations, has calculators and generates documents, with a Telegram bot in front and an admin panel behind.

Notice what the three jobs have in common. The system prepares something, and a person reads it before it counts. None of the three is a decision.

## Three things a person must still check

**The facts of the case.** The system knows only what it was told. If the request says "fixed-term contract" and the real arrangement is something else, the draft will be a correct document for the wrong situation. The reviewer's first question is whether the document describes what actually happened. Whether the text reads well comes second.

**Dates.** Dates carry most of the legal weight in HR: the day a contract starts, the day a notice was handed over, the day a period runs out. A date typed wrong at the start flows into every document that follows. Check each one against its source, which is the application, the signed notice or the timesheet.

**The current version of the law.** A regulation library is a snapshot. Someone has to keep it up to date, and the reviewer has to see which version an answer came from. If the citation shows the article and the date of its wording, the check takes a moment. If it shows nothing, the reviewer is back to searching by hand.

![Engraving of a sand hourglass standing beside a bundle of quill pens tied with ribbon](./2.webp)

None of the three is about style. AI drafts usually read well, and that is the trap: a fluent document with a wrong date looks finished. A human reviewer who sees clean text tends to trust it, so the check has to point at specific fields.

## The check as a step in the process

A check that depends on someone remembering it will be skipped in a busy week. Build it into the flow, so that a document cannot become final without passing it.

1. **Sort documents by risk.** A certificate of employment and a dismissal order do not need the same attention. Give each document type a level of check, as in the table below.
2. **Show the sources beside the draft.** The reviewer sees the facts that were used, the template and the cited article with its date, all on one screen.
3. **Write a short checklist for each document type.** Three to five lines that name the fields to compare, such as the start date against the application.
4. **Record the approval.** A name and a time on every document. A draft without them stays a draft.
5. **Keep the corrections.** Each edit a reviewer makes is a signal that the template, the data source or the library needs fixing.
6. **Name an owner for the regulation library.** One person, with a schedule for updates and a note of what changed.

| Document | What AI prepares | What a person checks | Level of check |
|---|---|---|---|
| Certificate of employment | The full text from HR data | Name, position, dates | Quick look |
| Leave order | The order, with the day count from the calculator | Dates against the application, days remaining | Quick look |
| Employment contract | A draft from the template with matching clauses | Contract type, pay, start date, special conditions | Full read |
| Notice of changed conditions | A draft with the notice period calculated | The reason, the delivery date, the deadline | Full read |
| Dismissal or disciplinary order | A draft and the cited articles | Everything, with a lawyer if the case is disputed | Full read and a second person |

The table is an illustration, and the right levels depend on your country and your company. The principle holds everywhere: the more a mistake costs, the more of the document a person reads.

![Engraving of a brass seal stamp and a stick of sealing wax beside a sealed letter](./3.webp)

This is the same split I described in [the 60-80% rule](/blog/human-in-the-loop). The system takes the rule-based share, and review and exceptions stay with people.

Put the review where the HR team already works. If drafts arrive in a separate tool that nobody opens, the check becomes a second job and gets postponed. A draft that appears in the HR system or the team's chat, with the sources and an approve button beside it, gets reviewed.

## An example with made-up numbers

Take a company with 2 HR specialists. Each spends 10 hours a week on routine documents, their time costs $30 an hour, and a trial on real documents shows that 60% of the work can be prepared by a system. The formula is the one from [how to calculate the payback of automation](/blog/automation-payback).

- Hours saved: 2 × 10 × 4.33 × 0.6 = 51.96 hours a month.
- Money saved: 51.96 × $30 = $1,559 a month.
- Running costs for AI usage, hosting and library updates: $150 a month, which leaves $1,409.
- A $6,000 system pays for itself in $6,000 ÷ $1,409 = 4.3 months.

Now the check. Say the team produces 120 documents a month: 90 with a quick look of 2 minutes and 30 with a full read of 10 minutes. That is 90 × 2 + 30 × 10 = 480 minutes, or 8 hours a month.

Those 8 hours are already inside the share that stays with people. The 40% that was not automated is 2 × 10 × 4.33 × 0.4 = 35 hours a month, so review takes about a quarter of it. The rest goes to unusual cases, signatures and conversations with employees.

The point of the second calculation is that review has a price, and you should count it before the build. If the check took 30 hours a month, the saving would shrink and the payback would stretch.

## What AI cannot do here

It is not a lawyer, and its output is not legal advice. Neither is this article. Labour law differs between countries and changes often, so check the current rules or ask a professional before you rely on any document.

It cannot know what nobody told it. A verbal agreement, a conflict behind a dismissal, a promise made in an interview: none of that is in the data, and all of it can matter.

It handles the common path. Templates cover the cases that repeat. A dispute, an unusual contract or a situation the policy never foresaw belongs to a person from the first step, as I argued in [processes I would not automate](/blog/processes-not-to-automate).

![Engraving of a brass magnifying glass lying on a stack of closed bound folders](./4.webp)

It should prepare documents and leave decisions about people to managers. Drafting an order is preparation. Deciding whom to hire, promote or dismiss is a different thing, and the EU's AI Act lists AI used for recruitment and for decisions on promotion or termination among its [high-risk uses](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689). Keep the tool on the paperwork side of that line.

It cannot keep itself up to date. A regulation library changes only when someone loads the new text, and a template changes only when someone edits it. Plan time for that upkeep every month, or the system drifts out of date without anyone noticing.

It also works with personal data. Employee records are sensitive, and most countries regulate where and how they are processed. Before you connect an HR system to any AI service, find out where the data goes, who can see it and what your local rules require.

## A decision rule

Automate HR paperwork when all of these are true:

- The same document types come up every week.
- Approved templates exist, and someone is responsible for them.
- The work sits under one country's law.
- A qualified person has the time to review, and their name goes on the approval.
- The payback by the formula is under a year, with review time and running costs counted.

Wait when the volume is a handful of documents a month, when there are no templates yet, or when most of the work is disputes and exceptions. In the second case, fix the templates first. That alone prevents mistakes, with no AI involved.

When you do start, begin with the lowest level of check: certificates and leave orders. They are frequent, the risk is small, and the team learns how the review step feels before a contract ever goes through it.

## Common questions

### Can AI write an employment contract?

It can draft one from your template and the facts you give it, and the draft is usually clean. A qualified person still has to confirm the contract type, the pay, the dates and any special conditions before anyone signs. Treat the draft as preparation, not as legal advice.

### Can AI replace an HR specialist?

No. It takes over the copying and the first draft. The specialist keeps the judgement: the facts, the exceptions, the conversation with the employee and the signature.

### How do I know the answer is based on the current law?

Ask the system to show the article and the date of its wording with every answer. Then make one person responsible for updating the regulation library on a schedule. Treat an answer that cannot show its source as a hint to research further.

### Is it safe to give employee data to an AI tool?

That depends on where the data goes and who can see it. Read the provider's terms, find out where the data is stored, and pass only the fields a document needs. If you are unsure what your country's rules require, ask a professional.

To see whether your own HR paperwork is worth automating, put your hours into the [payback calculator](/lab#roi).
