---
title: "Tracking signed documents: how to stop chasing paperwork"
description: "Set up a register of documents sent for signature, with deadlines, automatic reminders, scan matching and a weekly report of who is late."
date: 2026-08-13
tags: [Documents, Operations]
keywords: ["track signed documents", "document return tracking", "chasing signed paperwork", "automatic reminders to counterparties", "accounting document control"]
cover: ./cover.webp
coverAlt: "Engraving of a shepherd counting sheep through the gate of a stone fold"
---

Invoices, acts and contracts go out for signature, and a share of them never comes back. Nobody notices until the period closes, and then an accountant spends days on the phone. This article describes a system that replaces most of those calls: a register, deadlines, reminders, matching and one report.

## Where signed documents get lost

The route is always the same. A document is created in the accounting system and sent to a customer or supplier by email, post or courier. The other side has already received the goods or the service, so it has no reason to hurry. The signed copy waits in an inbox or on a desk.

On your side, nobody owns the question "what is still out". The accounting system knows that the document was issued. It does not know whether a signed copy came back. That knowledge is spread between a paper folder, a mailbox and an accountant's memory.

The documents in question are the ones both sides must sign: contracts and their annexes, delivery notes, reconciliation statements, and acts. An act is a short document that both parties sign to confirm that work was done. It is common in Belarus and neighbouring countries.

This is the problem behind [Vernu](/work/vernu), my B2B product for companies in Belarus, which is in development. It tracks the return of signed accounting documents with deadlines, automatic reminders to counterparties, scan processing and document matching. The method below does not depend on any product, and you can start it in a spreadsheet.

## The register of what is out

The centre of the system is one list with one row for every document sent for signature. Everything else reads from that list or writes to it.

| Field | What it holds | Why it is there |
|---|---|---|
| Counterparty | Company name and a contact email | Who gets the reminder |
| Document | Type, number, date and amount | What a returned scan is matched against |
| Sent | Date and channel: email, post or courier | When the clock starts |
| Due back | Sent date plus the agreed number of days | When the document becomes late |
| Status | Sent, reminded, scan received, original received, problem | Where it stands today |
| Owner | The responsible person on your side | Who acts when the machine cannot |
| Last contact | Date and kind of the last reminder | So nobody reminds twice in one day |

Three rules keep the register honest. A row is created at the moment of sending, and best of all automatically from the accounting system, because a row typed in later is a row that sometimes is not typed in.

A row is closed only by a returned document. "They promised to send it on Friday" is a note in the row and not a new status.

![Engraving of a wall rack of wooden pigeonholes, some holding rolled papers and some empty](./1.webp)

And the list of statuses stays short. Five are enough. If you need the paper original as well as a scan, the two "received" statuses show which of them has arrived.

## Deadlines and reminders

A document without a due date is never late, so every row gets one. Choose a standard term for each kind of document, for example 10 days for an act sent by email and 20 days for originals sent by post. It helps to write the term into your contracts, so that the reminder refers to something both sides agreed.

Then set a ladder of reminders. This is the one I would start with:

1. **On the due date:** a short reminder by email to the contact who received the document.
2. **7 days late:** a second reminder, with the counterparty's accountant in copy if you know the address.
3. **14 days late:** the case goes to a named person on your side, who phones.
4. **30 days late:** the case goes to a manager, who decides what happens next with this customer or supplier.

The first two steps are work for a machine. The last two are work for people, because a phone call and a commercial decision need judgement. That split follows the general rule about [what stays with people after automation](/blog/human-in-the-loop).

![Engraving of an hourglass in a turned wooden frame with half the sand run through](./2.webp)

A few details decide whether reminders help or annoy:

- Send one message per counterparty, with all outstanding documents in a table. A customer with 12 documents out should get 1 email, not 12.
- Attach the document again, and say exactly what to do: sign, scan, reply to this email, post the original to this address.
- Send from an address that a person or the system actually reads.
- Stop the moment the document arrives. Few things irritate a customer more than a reminder about a document they returned yesterday.
- Skip weekends and public holidays.

Reminders work because they are regular and nobody has to remember them. A person chases when there is time. A schedule chases every week, politely, in the same words.

## Returned scans and matching

Signed documents mostly come back as scans: a PDF or a phone photo, often several documents in one file, often named something like "scan0043". Processing them by hand means opening each one, working out what it is, finding its row and ticking it. This is where most of the minutes go.

The automated version has five steps.

1. **Collect.** All returned scans arrive in one place: a dedicated mailbox or an upload link. Replies to reminders land there too.
2. **Read.** AI reads each page and returns the type of document, its number, its date, the counterparty and the amount. It also reports whether the signature area is filled in. I described the technique in [AI document processing](/blog/ai-document-processing).
3. **Match.** The system looks for the row with the same number, date and counterparty, and uses the amount as a check.
4. **Close or escalate.** If everything agrees, the row is closed and the scan is attached to it. If anything is off, the scan goes to a person with a note that says what is off.
5. **Store.** The file is named by a rule and linked to the row, so "show me the signed act" takes seconds.

The idea of matching two halves is very old. For centuries the English Exchequer recorded a debt on a notched stick, split it in two and gave each party one half. As the [Science Museum's description](https://collection.sciencemuseumgroup.org.uk/objects/co60506/tally-sticks-medieval-exchequer-tallies) puts it, the debt was settled when the halves "tallied". The register row and the returned scan are the same two halves.

![Engraving of a notched wooden tally stick split lengthwise into two matching halves](./3.webp)

The list of exceptions should be explicit. A scan goes to a person when no row matches, when two rows match, when the amount differs, when a page is missing, when the signature area is empty, or when someone has corrected the document by hand. A document with a crossed-out amount must never close a row on its own.

If you also need paper originals, the scan moves the row to "scan received". The envelope that arrives later moves it to "original received", and a person ticks that on receipt.

## The report of who is late

The register produces one report, once a week, on one page. It is sorted by counterparty and shows:

- how many documents are past their due date;
- the age of the oldest one, in days;
- the total amount of those documents;
- the owner on your side.

Group the lateness into three bands: up to 14 days, 15 to 30 days, and over 30. The first band is the machine's business. The third is a list for a manager.

The report has more readers than the accounting team. An account manager can look at it before a meeting with a customer. A director can look at the five worst lines before the period closes, while there is still time to act.

It also shows patterns. If one counterparty is late every month, more reminders will not fix it, and the fix is a different arrangement with that company, such as signing on delivery. And two figures from the report tell you whether the system works at all: the share of documents returned on time, and the average number of days to return.

## An example with made-up numbers

Take a service company that sends 500 documents a month for signature. Two accountants look after the returns.

- 35% are not back by the due date: 500 × 0.35 = 175 documents. Each needs at least one reminder by hand, at 4 minutes: 175 × 4 = 700 minutes.
- Every returned scan is opened, identified and ticked off, at 2 minutes: 500 × 2 = 1,000 minutes.
- The register is updated by hand, at 45 seconds a document: 500 × 0.75 = 375 minutes.

That is 2,075 minutes, or 34.6 hours a month. Divided by 4.33 weeks, it is 8 hours a week, or 4 hours for each accountant.

Now the [payback formula](/blog/automation-payback). Assume a system takes over 70%: the reminders, the clean matches and the register entries. The phone calls, the mismatched scans and the disputes stay with people.

- Hours saved: 2 × 4 × 4.33 × 0.7 = 24.25 hours a month.
- Money saved at $25 an hour: 24.25 × $25 = $606 a month.
- A $4,000 system pays for itself in 4,000 ÷ 606 = 6.6 months.

The formula ignores running costs, so subtract them. With $60 a month for hosting and AI reading, the saving is $546, and the payback is 4,000 ÷ 546 = 7.3 months.

![Engraving of a brass spike file on a round base holding a stack of paper slips](./4.webp)

The hours are the part that can be counted. The example leaves out the documents that would have stayed lost, and what one missing signature costs when someone asks for it.

## What a tracking system cannot do

It cannot make a counterparty sign. It makes lateness visible and reminders regular. The pressure itself is commercial: who phones, and what your company is prepared to hold back.

It does not decide what is legally sufficient. Whether a scan is enough, whether a stamp is needed and who may sign depend on the country, the kind of document and your contract. Check the current rules with your accountant or lawyer, and record the answer in the register as a rule.

It cannot read everything. Faint scans, handwriting and photos of crumpled pages go to a person. It can see that a signature is present, and it cannot tell you that the signature is genuine.

It does not remove the paper. Originals still travel by post and still need a folder.

And where both sides can use electronic document exchange with a legally recognised electronic signature, that is the better fix, because the return trip disappears. Tracking is for the documents and counterparties that stay on paper and scans. For the wider picture of accounting work, see [AI in bookkeeping](/blog/ai-in-bookkeeping).

## A decision rule

- **Under 50 documents a month, one person:** a spreadsheet with the seven fields and a 20-minute review every week. No automation.
- **50 to 200 a month:** keep the spreadsheet as the register and automate the reminders. They are the cheapest part to build and the most useful.
- **Over 200 a month, or more than one person chasing:** a full system with automatic register entries, reminders and scan matching. Check it with the payback formula first. Under a year is a good candidate.
- **If missing documents are found only at period close:** start with the register at any volume. You cannot fix what you cannot list.

## Common questions

### How do I keep track of documents sent for signature?

Keep one register with a row per document: counterparty, number, date, amount, date sent, due date and status. Create the row when the document goes out, and close it only when the signed copy is back. Review everything past its due date once a week.

### How often should I remind a client to return signed documents?

A workable ladder is a reminder on the due date, a second one 7 days later, a phone call from a named person after 14 days, and a manager's decision after 30. Send one message per client that lists all outstanding documents.

### Can AI check whether a scanned document is signed?

It can read the number, date and amount and see whether the signature area is filled in. That is enough to match most clean scans to the register. It cannot confirm that the signature is genuine or that the signer had authority, so anything unclear goes to a person.

### Is a scan of a signed document enough?

It depends on the country, the type of document and what your contract says. Sometimes a scan is accepted, and sometimes you need the paper original or an electronic signature of a specific kind. Ask your accountant or lawyer.

Count your own hours on returns for a week, then put them into the [payback calculator](/lab#roi).
