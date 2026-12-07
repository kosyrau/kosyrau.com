---
title: "Choosing an AI model for a business task: cost, speed and quality"
description: "Choose an AI model with a test set of your own cases: measure quality, speed and cost per task, and see when a smaller model is enough."
date: 2026-08-05
tags: [AI, Tools]
keywords: ["how to choose an AI model", "LLM comparison for business", "best AI model for a task", "LLM cost vs quality", "model routing", "AI model evaluation"]
cover: ./cover.webp
coverAlt: "Engraving of a stable yard with a draught horse and a small pony beside two carts"
---

New AI models arrive several times a year, and each one leads some chart. A chart cannot tell you which model reads your invoices correctly at a price that makes sense. This article gives a method that can: a small test set of your own cases, and three numbers for each model.

## Tokens and context in plain words

Two terms appear in every price list, so they come first.

A token is the unit a model reads and writes. It is a piece of a word: OpenAI's rule of thumb is that [one token is about 4 characters](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them), or three quarters of an English word. A one-page letter is a few hundred tokens.

Vendors charge per million tokens, with one price for what the model reads (the input) and a higher one for what it writes (the output). The price lists of [OpenAI](https://developers.openai.com/api/docs/pricing), [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) and [Google](https://ai.google.dev/gemini-api/docs/pricing) all share that structure. At the time of writing, the largest model in a vendor's range often costs 10 times more per token than the smallest, and sometimes far more.

The context, or context window, is how much text the model can keep in view at once: your instructions, the document, the conversation so far and its own answer.

Think of a desk. A bigger desk holds more papers. But the desk is cleared after every request, so everything must be laid out again for the next one, and you pay for each page each time.

Two consequences follow. A long input costs money on every call, even when the answer is one word. And a model does not remember your earlier requests unless your software sends them again.

## The task and the test set

Leaderboards rank models on general tests: exam questions, coding problems, puzzles. They show which model is strong in general. They do not show which model can read a crooked scan of your supplier's invoice, and for that you need a test of your own.

Start with the task, written in one sentence with its input and its output. "From a supplier invoice in PDF, return the supplier name, the invoice number, the date, the total and the tax amount." Or: "From a customer email, return one of 6 categories and the order number, if there is one." If you cannot write that sentence, no model will write it for you.

Then collect 20 to 50 real cases. Real means taken from last month's work and not written for the test. Include the ugly ones in their true proportion: the scan at an angle, the email that is a reply to a reply, the document in a second language.

![Engraving of a set of graduated brass weights in a fitted wooden box](./1.webp)

For each case, write down the correct answer. This is the dull part and the valuable part, and someone who knows the work has to do it. The result is what engineers call an evaluation set, and it will outlive any model you choose with it.

Last, decide what "correct" means before you look at any result. For fields pulled from a document, every field matches exactly. For a category, it is the same category. For a written reply, use a short checklist judged by a person: it answers the question, it invents nothing, the tone is right.

Set the pass mark at the same time. For example: 95% of cases correct, with the rest caught by a person at review. I wrote more about that division of work in [what stays with people after automation](/blog/human-in-the-loop).

## Three numbers for each model

Run the same cases through two models from one vendor: its largest and one of its smaller ones. Give both the same instructions. Record three numbers.

| Number | How to measure it | What it decides |
|---|---|---|
| Quality | The share of test cases that are correct by your rule | Whether the model can do the job at all |
| Speed | Seconds from the request to the complete answer, typical and worst | Whether a person can wait for it |
| Cost per task | Input and output tokens of a typical case, multiplied by the price list | Whether your volume is affordable |

Quality comes first, because a fast, cheap, wrong answer has a cost of its own. Someone has to find it and fix it. Put a price on one error, in minutes of a person's time multiplied by the hourly cost, and the comparison becomes arithmetic.

Speed matters when a person is waiting: a customer in a chat, an employee filling in a form. For work done in the background, 2 seconds or 20 makes no difference.

Cost per task is the smallest of the three numbers and the one people worry about most. Multiply it by the monthly volume before you form an opinion. At $0.02 per document, 2,000 documents cost $40 a month, and 2,000,000 cost $40,000.

![Engraving of a sledgehammer and a small jeweller's hammer side by side on a workbench](./2.webp)

Then read the failures, and not only the score. Go through every case each model got wrong. Failures often cluster: all the scans, all the long emails, one supplier. A cluster is good news, because a cluster can be handled with a rule.

The reading is simple. If both models pass, take the smaller one. If only the large one passes, take it, and check whether clearer instructions and an example or two lift the small one.

If neither passes, look at the task definition and the data first. A third model is unlikely to rescue a vague task.

## Routing easy cases to a cheaper model

Routing means sending each case to the cheapest model that can handle it. A post room does the same when it puts ordinary letters on one desk and registered ones on another.

There are two simple ways to route.

1. **By a rule you can check before any model runs.** The type of document, its length, its language, whether it is a scan. Clean PDFs go to the small model and scans go to the large one.
2. **By escalation.** The small model answers first. A check then decides whether the answer is acceptable: all required fields are present, the total equals the sum of the lines. Answers that fail go to the large model, and what fails there goes to a person.

Routing adds a moving part. There are two sets of instructions to maintain and two models to test after every change. It pays only at volume, and the example below shows where the line is.

![Engraving of a railway points lever standing beside two diverging tracks](./3.webp)

For reading documents in general, including what to do with the cases no model gets right, see my article on [AI document processing](/blog/ai-document-processing).

## A plan for model updates

A model is closer to a subscription than to a purchase, because the vendor will change it. Vendors retire older models on a published schedule: see the deprecation pages of [OpenAI](https://developers.openai.com/api/docs/deprecations) and [Anthropic](https://platform.claude.com/docs/en/about-claude/model-deprecations). The notice is counted in months, and after the retirement date requests to the old model fail.

Four habits make that a routine event:

1. Keep the exact model version in one setting, so changing it is one edit and not a search through the code.
2. Keep the test set, and run it again on every change of model or instructions. The 40 cases that chose the model now guard against a silent drop in quality.
3. Put the vendor's retirement dates in a calendar, with a reminder 2 months ahead.
4. Keep instructions and test cases in plain files that are not tied to one vendor, so a second vendor's model can be tried in an afternoon.

A newer model is not automatically better at your task. It can be better on average and worse on your invoices, and the test set is how you find out.

## An example with made-up numbers

A company wants to read supplier invoices into its accounting system, 8 fields per invoice. All prices and scores below are invented.

The test set is 40 real invoices: 30 clean PDFs and 10 scans. A case counts as correct only when all 8 fields match.

| Measure | Large model | Small model |
|---|---|---|
| Clean PDFs correct | 30 of 30 | 30 of 30 |
| Scans correct | 9 of 10 | 4 of 10 |
| Total correct | 39 of 40 (97.5%) | 34 of 40 (85%) |
| Seconds per invoice | 7 | 2 |
| Cost per invoice | $0.02 | $0.002 |

The company processes 2,000 invoices a month, and 500 of them are scans. An error caught at review costs 5 minutes of a bookkeeper's time at $30 an hour, which is $2.50.

- **All large.** Model: 2,000 × $0.02 = $40. Errors: 10% of 500 scans is 50, and 50 × $2.50 = $125. Total: $165.
- **All small.** Model: 2,000 × $0.002 = $4. Errors: 60% of 500 scans is 300, and 300 × $2.50 = $750. Total: $754.
- **Routed, PDFs to small and scans to large.** Model: 1,500 × $0.002 + 500 × $0.02 = $13. Errors: 50 × $2.50 = $125. Total: $138.

The small model looks 10 times cheaper and turns out 4.6 times more expensive, because errors cost more than tokens. Routing saves $165 − $138 = $27 a month, which will not pay for a router. At this volume the answer is the large model for everything, and the scans are the thing to improve.

![Engraving of a wooden abacus with rows of beads pushed to one side](./4.webp)

Now multiply the volume by 100. At 200,000 invoices a month, the model line is $4,000 for all large. Routed, it is 150,000 × $0.002 + 50,000 × $0.02 = $1,300. A saving of $2,700 a month justifies the extra moving part.

Speed never entered the decision. Invoices are processed in the background, and nobody waits for them.

## What the test cannot tell you

A test of 40 cases is a rough instrument. One case is 2.5 percentage points, so 95% and 97.5% are the same result. And 30 correct out of 30 does not prove that the model never fails on clean PDFs. It shows that failures are too rare to appear in 30 tries, so keep counting errors in real use.

The test covers the cases you thought to include, and real work will bring others. Add each new failure to the set, and it becomes more useful every month.

It does not cover where your data goes. Whether you may send customer documents to a given vendor, and where they are processed, is a matter for the contract and for privacy law. Check the current rules, or ask a professional, before the first real document is sent.

It measures a model at one moment. Response times change with load, and vendors update their models, which is why the test is kept and repeated.

It also says nothing about a model that takes actions, such as sending emails or changing records. That needs a different kind of test and tighter limits.

## A decision rule

1. If the task cannot be written in one sentence with an input and an output, stop and define it.
2. If no model reaches your pass mark, fix the data or the task, or leave the work with people.
3. If the small model passes, use it.
4. If only the large model passes and the monthly model cost is under about $100, use it and stop optimising. Your time costs more than the difference.
5. If a person waits for the answer, set a time limit first, for example 3 seconds, and choose among the models that meet it.
6. Add routing only when the monthly saving would pay for building it within a year.

## Common questions

### Which AI model is best for business?

No single one. The model at the top of a public ranking can lose to a smaller one on your documents. Test two or three on 20 to 50 of your own cases and let the numbers decide.

### Is a cheaper AI model good enough?

For narrow tasks with clear rules, such as sorting emails or pulling fields from clean documents, it often is. It tends to fall behind on messy input and on tasks that need several steps of reasoning. Run both on the same cases and count.

### How many test cases do I need?

20 is enough to see a large difference and to find clusters of failures. 50 gives a steadier picture. After that, add cases as real failures appear, instead of building a large set in advance.

### What is a context window?

It is the amount of text a model can take in at once, measured in tokens: instructions, documents, conversation and answer together. Everything in it is paid for on every request. Documents longer than the window have to be split or searched first, which I covered in [RAG, fine-tuning or a long prompt](/blog/rag-vs-fine-tuning).

To see what reading a document looks like in practice, try the document reader demo in the [Lab](/lab).
