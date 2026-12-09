---
title: "AI document processing: turning PDFs and scans into clean data"
description: "Follow each step of AI document processing from scan to accounting entry, set confidence thresholds and check whether it pays at your volume."
date: 2026-02-16
tags: [Documents, Automation]
keywords: ["AI document processing", "intelligent document processing", "extract data from PDF with AI", "invoice data extraction", "OCR vs AI", "document automation"]
cover: ./cover.webp
coverAlt: "Engraving of a foundry yard with carts of rough ore and stacked metal bars"
---

Invoices, delivery notes and contracts arrive as PDFs and scans, and someone retypes them into the accounting system or the CRM. This article explains how AI document processing works step by step, where it goes wrong and how to tell whether it pays at your volume.

## The pipeline in six steps

A document processing system is a short production line. Each station does one job and passes the result on.

1. **Capture**: the document gets into the system.
2. **Classification**: the system decides what kind of document it is.
3. **Extraction**: it pulls out the values you need.
4. **Validation**: it checks those values against rules.
5. **Human review**: a person looks at what the system was unsure about.
6. **Export**: clean data goes into accounting, the CRM or a spreadsheet.

A useful mental picture is a foundry. Rough ore comes in at one end in every shape, and identical bars leave at the other. Most of the work in between is checking, not melting.

The steps matter separately because they fail separately. When a system "does not work", the cause is usually one station: a bad scan at capture, a missing rule at validation, or no review screen at all.

## The steps in detail

### Capture and classification

Documents arrive by email, through an upload page, from a scanner or as a photo from a phone. Capture means collecting all of them in one queue, with a record of where each came from and when.

There are two kinds of PDF, and the difference decides a lot. A PDF produced by accounting software contains real text that a program can read directly. A scan is a picture of a page. To read a picture, the system uses OCR, optical character recognition: software that turns an image of text into text.

Scan quality sets the ceiling for everything after it. Amazon's guidance for its Textract service [recommends at least 150 DPI and pages in their upright reading orientation](https://docs.aws.amazon.com/textract/latest/dg/textract-best-practices.html). DPI means dots per inch, the fineness of the scan. A scanner set to 300 DPI and a rule against phone photos taken at an angle remove many errors before any AI is involved.

![Engraving of round wire spectacles lying on a creased sheet of paper](./1.webp)

Classification is the sorting step. One email can carry an invoice, a delivery note and a signed contract in a single file. The system splits the file into documents, labels each one by type and sends it down the right path, because an invoice and a contract need different fields and different checks.

### Extraction

Extraction turns a page into named values: supplier, tax number, invoice number, date, net amount, tax, total and the table of line items.

Older systems needed a template for every layout: "the total is in the bottom right corner". A new supplier meant a new template. Current systems read a layout they have never seen, the way a new bookkeeper finds the total on an unfamiliar invoice.

There are two families of tools. The first is specialised document services from the large cloud providers, such as Amazon Textract, [Google Document AI](https://cloud.google.com/document-ai) and [Azure Document Intelligence](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/overview), which include ready models for common documents such as invoices. The second is general language models, which read the page and return the fields you ask for. Many systems combine the two: one tool reads the text, another interprets it.

The output is structured data, which means every value sits in its own named field, ready for a program to use. Alongside each value, most tools return a confidence score: a number that says how sure the system is that it read the value correctly.

### Validation against rules

Validation is where a document system earns trust. A model can be confidently wrong, and plain rules catch what confidence misses.

| Check | Example | If it fails |
| --- | --- | --- |
| Arithmetic | Line items add up to the net amount; net plus tax equals the total | Review, with the difference shown |
| Format | The date is a real date; the tax number has the right length | Review |
| Master data | The supplier exists in your records; the order number is open | Review, or a request to add the supplier |
| Duplicates | Same supplier, number and amount already entered | Stop and flag |
| Plausibility | The amount is within the usual range for this supplier | Review |

These rules are ordinary programming with no AI in them, and that is their strength: they give the same answer every time. A total that does not match the sum of its lines is wrong, whatever the model thinks.

![Engraving of brass calipers measuring a short metal bar beside two others](./2.webp)

Master data deserves a word. It is the list of things your business already knows: suppliers, customers, products, open orders. Matching each extracted value against it turns "a string that looks like a company name" into "supplier number 214 in our records".

### Confidence thresholds and human review

A threshold is the confidence level above which a value passes without a person. Everything below it goes to a review queue.

There is no universal number. The same Amazon guidance says the right threshold depends on the application: for archiving handwritten notes it might be as low as 50%, and for business processes that involve financial decisions it might need to be 90% or higher. Set thresholds per field. A total and a bank account deserve a strict one. A free-text description can pass on a loose one.

The review screen decides whether people accept the system. A good one shows the document on one side and the fields on the other, with only the doubtful values highlighted, so the reviewer confirms or corrects in seconds. A bad one makes the person read the whole document again, and the saving disappears.

Two numbers describe how the system performs. The straight-through rate is the share of documents that pass with no human touch. The error rate is the share of wrong values that reached the accounting system anyway. A stricter threshold lowers both, and the right setting is the point where one more error would cost more than one more minute of review.

### Export

Clean data leaves through an API, which is a door one program opens for another, or as an import file that your accounting system or CRM already accepts. I build that connection with n8n, Make or Zapier, and I have compared [the three tools](/blog/n8n-vs-make-vs-zapier).

Three details separate a system you can audit from one you cannot. Every entry keeps a link back to the original file and page. Every value records who approved it, the system or a named person. And the export is safe to repeat, so a retry after a failure never creates a second invoice.

Documents sit at the centre of several of my own projects. At [Belcert BY](/work/belcert), the certification centre I run, document preparation is automated with AI, and I use it myself. [Vernu](/work/vernu), which is in development, includes scan processing and document matching for signed accounting documents. Accountant AI, also in development, covers source documents as one part of bookkeeping.

## What goes wrong

| Problem | What happens | What helps |
| --- | --- | --- |
| Handwriting | Low confidence, confused digits | Typed forms where you control them, review for the rest |
| Stamps and signatures over text | The text underneath is lost or misread | Validation rules, review of the affected fields |
| Tables | Merged cells and tables that run onto the next page break the rows | Comparing the sum of the lines with the total |
| Bad scans | Skew, shadows, low resolution | Scanner settings; rejecting the file and asking again |
| Missing values | A language model fills the gap with a plausible value | An instruction to return an empty field, plus master data checks |

The last row is the dangerous one. A misread digit usually fails a check. An invented value looks right: a date in the correct format, a tax number of the correct length. The defence is to tell the model that an empty field is an acceptable answer, and then to verify every key value against something outside the document.

![Engraving of an overturned inkwell with ink spreading across a blank sheet](./3.webp)

Layouts also drift. A supplier changes its invoice design, and a field that was read correctly for a year starts to fail. Watch the straight-through rate per supplier each month, and a drop will show you where to look.

## An example with made-up numbers

I use the formula from the article on [how to calculate the payback of automation](/blog/automation-payback). Take a company where 2 bookkeepers each spend 12 hours a week entering supplier invoices. Their time costs $28 an hour, and 70% of the task can be automated.

- Hours saved: 2 × 12 × 4.33 × 0.7 = 72.74 hours a month.
- Money saved: 72.74 × $28 = $2,037 a month.
- Minus $90 a month for processing and hosting: $1,947.
- A $7,000 system pays back in 7,000 ÷ 1,947 = 3.6 months.

Now make the documents worse. Half of them are handwritten delivery notes, and only 40% of the task can be automated.

- Hours saved: 2 × 12 × 4.33 × 0.4 = 41.57 hours a month.
- Money saved: 41.57 × $28 = $1,164, minus $90 is $1,074 a month.
- Payback: 7,000 ÷ 1,074 = 6.5 months.

Both cases pay back within a year, and the gap between them is the point. The automatable share comes from your documents, not from the tool, so [measure the process](/blog/measure-process-before-automation) before you price the build.

## What the system cannot do

It reads. It does not decide whether an invoice should be paid, whether a price is fair or whether a contract clause is acceptable. Those stay with the person who signs.

It does not arrive with a guaranteed accuracy. Figures published by any vendor were measured on that vendor's documents. The only number that counts is the one from a test on yours.

![Engraving of three thick bundles of papers tied with ribbon on a shelf](./4.webp)

It does not remove legal duties. Documents contain personal and commercial data, and many must be kept in their original form for a set number of years. Where the files are processed, how long a provider keeps them and what you must retain are questions for the current rules in your country and for your accountant or lawyer.

## A decision rule

- **More than about 200 documents a month of a few repeating types:** a strong candidate. Run the payback sum.
- **Fewer than 30 a month:** keep it manual. The build will not return its cost.
- **Every document different, such as one-off contracts:** use AI as a reading aid for a person, not as a pipeline.

Before any build, I would run a test on 50 real documents, including the worst ones. Count, field by field, how many values came out right. If the key fields are wrong on more than 1 document in 10 after you have fixed the scan quality, narrow the scope to the document types that work.

## Common questions

### How accurate is AI document processing?

It depends on the documents more than on the tool. Clean typed invoices are read with few errors, and handwriting or poor scans with many more. Judge a system by the errors that remain after validation and review, measured on a sample of your own documents.

### What is the difference between OCR and AI document processing?

OCR turns a picture of a page into text. Document processing goes further: it works out which piece of text is the invoice number or the total, checks the values against rules and sends them to your accounting system.

### Can AI read handwritten documents?

Partly. Neat block letters in a form are often read well enough to be useful, while cursive and digits squeezed into small boxes come back with low confidence. Plan a human review for every handwritten field that matters.

### Is it safe to send company documents to an AI service?

That depends on the provider's terms: where the data is processed, how long it is kept and whether it is used to train models. Read the data processing terms before the first upload, and ask a professional when the documents hold regulated data.

## The next step

The [Lab](/lab) has a document reader demo, which is a quick way to see the idea at work before you run a test on your own files.
