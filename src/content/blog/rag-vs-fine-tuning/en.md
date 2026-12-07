---
title: "RAG, fine-tuning or a long prompt: teaching AI your business"
description: "Choose between a long prompt, RAG and fine-tuning for answers from your own documents, with a cost example, a test method and a decision rule."
date: 2026-05-20
tags: [AI, Documents]
keywords: ["RAG vs fine-tuning", "retrieval augmented generation explained", "train AI on company data", "AI knowledge base", "RAG for business", "long context vs RAG"]
cover: ./cover.webp
coverAlt: "Engraving of a library reading room with tall shelves and a rolling ladder"
---

An AI model knows a great deal about the world and nothing about your company: your price list, your contracts, your procedures. There are three ways to close that gap, and they differ widely in cost and effort. This article explains each one, shows when it fits, and gives you a way to test the result before anyone relies on it.

## Three ways and one analogy

Picture a capable new employee on their first day. They are well educated and have never seen your handbook.

**The long prompt** is handing them the whole handbook and asking them to re-read it before every answer. It works well while the handbook is thin.

**RAG**, short for retrieval-augmented generation, is giving them a filing cabinet with a good index. For each question they pull the few pages that matter, read them, answer, and tell you which pages they used.

**Fine-tuning** is sending them on a training course. They come back with new habits: a tone, a format, a way of sorting cases. They do not come back knowing this month's price list.

| | Long prompt | RAG | Fine-tuning |
| --- | --- | --- | --- |
| What it changes | What the model reads each time | What the model reads each time | How the model behaves |
| Fits | A small set of documents | A large or growing archive | A fixed style or format at high volume |
| Breaks when | Documents outgrow the model's reading limit | Search returns the wrong pages | Facts change |
| Effort to build | Days | Weeks | Weeks, plus many worked examples |

## The long prompt

Every model has a context window, the amount of text it can read in one go, measured in tokens. A token is about three-quarters of a word. I explained how tokens are counted and priced in [the real cost of AI automation](/blog/ai-automation-costs).

Those windows have grown. Google writes that many of its Gemini models accept [1 million tokens or more](https://ai.google.dev/gemini-api/docs/long-context). Anthropic's guidance is that a knowledge base under 200,000 tokens, about 500 pages, [can simply be included in the prompt](https://www.anthropic.com/engineering/contextual-retrieval) with no retrieval at all.

So for a small company the first option is often enough. There is no search step to go wrong, the build is short, and updating it means replacing a file.

![Engraving of a thick closed handbook with brass clasps beside folded spectacles](./1.webp)

It has two costs. You pay for every page on every question, although vendors bill repeated text at a reduced cached rate. And very long inputs are read less evenly: a 2023 study called [Lost in the Middle](https://arxiv.org/abs/2307.03172) found that models used information best at the start or end of a long input and worst in the middle. Models have improved since, but it is a reason to test with questions whose answers sit deep inside the documents.

## Retrieval step by step

The name RAG comes from [a 2020 research paper](https://arxiv.org/abs/2005.11401), and the idea is simple: search first, then answer from what the search found. It works in five steps.

1. **Split.** Each document is cut into chunks, passages of a few hundred tokens, with the heading they belong to.
2. **Index.** The chunks are stored for two kinds of search. One is by meaning: an embedding turns a passage into a list of numbers, so that passages about the same thing sit close together. The other is by exact words, which catches article numbers and product codes.
3. **Search.** For each question, the system finds the chunks most likely to hold the answer. A second pass can re-rank them, so that only the best few reach the model.
4. **Answer.** The model receives the question, those chunks and one instruction: answer only from this text, and say so when the answer is not there.
5. **Cite.** The reply shows which document and passage each statement came from.

Most failures happen in steps 1 and 3. A table cut in half, or a clause separated from the heading that gives it meaning, cannot be found again. When the search brings the wrong pages, the model answers from the wrong pages, politely and fluently.

## Sources in every answer

An answer that points to its source can be checked in 10 seconds. An answer without one has to be either trusted or researched again, which removes the point of asking.

Citations also expose the system's own mistakes. If the quoted passage has nothing to do with the question, you know the search failed, and you know where to look.

A good citation is narrow: the document, the section and the sentence quoted. "See the handbook" is not a source.

In some fields the reference is most of the answer. КадроВед AI, an HR assistant I built for Belarus, [answers labour-law questions with RAG over regulations](/work/kadroved) and generates HR documents. Law is the clearest case for retrieval: the text changes, and an answer is only useful if it names the regulation behind it.

![Engraving of an open book with a magnifying glass resting on the page](./2.webp)

The same care applies to you as a reader of such answers. On legal, tax or HR questions, treat the output as a draft with references, check the current rules, and ask a professional when the decision matters.

## Fine-tuning

Fine-tuning means training an existing model further on your own examples: many pairs of "this input, this ideal output". Afterwards the model behaves that way by default, without being told each time.

It is the right tool for behaviour, not for knowledge. OpenAI's own guide on the subject [separates the two problems](https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy): when the model lacks information, give it context through retrieval, and when it has the information but responds inconsistently, consider fine-tuning.

For a small company in 2026 I treat it as a last resort, for three reasons. Preparing good examples takes people's time, and the trained model has to be redone when the base model is retired.

The third reason is that the option itself is narrowing. In May 2026 OpenAI [began closing self-serve fine-tuning to organisations that had not used it before](https://developers.openai.com/api/docs/deprecations). Open models that you host yourself can still be tuned, but then you are running servers.

## A cost comparison with made-up numbers

Take a company with 400 pages of procedures and price lists, and staff who ask 1,500 questions a month.

At 500 words a page, that is 200,000 words, or about 267,000 tokens. Use a made-up price of $3 per million input tokens and $15 per million output tokens, and answers of 300 tokens each. Output is the same in every option: 1,500 × 300 = 450,000 tokens, which costs $6.75.

**Long prompt.** Each question sends all 267,000 tokens. That is 1,500 × 267,000 = 400.5 million tokens, or $1,201.50 a month at full price. If cached text is billed at a tenth, it falls to about $120, and with output the month costs about $127.

One caution about that discount: cached text is kept only for a short time, so it depends on questions arriving steadily through the day.

**RAG.** Each question sends 6 chunks of 400 tokens plus 600 tokens of instructions and question, 3,000 in all. That is 4.5 million tokens, or $13.50. Add $6.75 of output and a made-up $30 to host the search index, and the month costs about $50.

| | Build (made-up) | Per month |
| --- | --- | --- |
| Long prompt, cached | $1,000 | $127 |
| RAG | $4,000 | $50 |

RAG saves $77 a month and costs $3,000 more to build. On cost alone it needs 3,000 ÷ 77 = 39 months to catch up, so at this size the long prompt wins.

![Engraving of two unequal stacks of coins beside a small leather purse](./3.webp)

Now multiply the questions by 10. At the cached rate the long prompt costs $1,201.50 + $67.50 = $1,269 a month. RAG costs $135 + $67.50 + $30 = $232.50. The difference is about $1,036 a month, and the extra build pays back in under 3 months.

The lesson is that volume and document size decide, not fashion. Fine-tuning is missing from the table because it does not solve this task: it would not know the price list.

## A test set for quality

Whichever route you take, test it the same way, with questions whose answers you already know.

1. Collect 50 real questions from staff or customers.
2. Include 10 whose answer is not in the documents at all.
3. Have the person who knows the subject write the correct answer and the page it is on.
4. Run all 50 and score three things: the answer is right, the cited source is the right one, and the 10 unanswerable questions get "I do not know".
5. Change one thing at a time and run the set again.

A score such as "44 of 50" is something an owner can read without a glossary. I would not launch while any of the 10 unanswerable questions receives a confident invented answer.

When a question fails, look at the cited passage first. If the passage is wrong, the fault is in the search. If the passage is right and the answer is still wrong, the fault is in the instructions or the model.

Keep the set. Run it again whenever the documents, the instructions or the model change.

## What none of the three can do

None of them repairs the documents. Two versions of a price list that contradict each other will produce two answers. Scans with poor text have to be cleaned first, which I covered in [AI document processing](/blog/ai-document-processing).

None of them handles permissions unless you build them. A retrieval system will show the salary file to whoever asks, if the salary file is in the index.

![Engraving of a brass padlock on a hasp across the doors of a tall cabinet](./4.webp)

Retrieval is also weak at questions about everything at once, such as "which of our 300 contracts have a penalty clause". It finds passages, and it does not count across the whole archive. That needs a different design, where each contract is read once and the facts go into a table.

And none of them is right every time. For decisions that matter, a person still checks, which is the subject of [the 60-80% rule](/blog/human-in-the-loop).

## A decision rule

- **Start with a long prompt** when the documents fit in the model's window with room to spare and the number of questions is modest.
- **Move to RAG** when the documents no longer fit, when different people are allowed to see different documents, when every answer must point to an exact passage in a large archive, or when volume makes re-reading everything expensive.
- **Consider fine-tuning** only after the facts are handled and the remaining problem is behaviour: a format, a tone or a classification repeated at high volume.

The three combine. A system can retrieve the facts and still use a tuned model to write them in the house style.

## Common questions

### What is RAG in simple terms?

RAG is a way of making an AI model look things up before it answers. The system searches your documents for the passages related to a question and gives them to the model, which answers from that text and cites it.

### Is RAG better than fine-tuning?

They solve different problems. RAG gives a model facts it does not have, and fine-tuning changes how it behaves. For answering from company documents, retrieval or a long prompt is nearly always the right start.

### How many documents do I need before RAG makes sense?

As a rough guide, a few hundred pages still fit in a long prompt. Beyond that, or when the number of questions grows large, retrieval becomes the practical choice. The cost example above shows how to check with your own figures.

### Does RAG stop AI from making things up?

It reduces it and makes it visible, because every statement can be traced to a passage. It does not remove it, which is why the test set includes questions with no answer.

There is a document reader demo in [the Lab](/lab) if you want to try the idea on a small scale first.
