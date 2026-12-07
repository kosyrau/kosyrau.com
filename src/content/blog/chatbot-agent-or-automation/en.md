---
title: "Chatbot, AI agent or plain automation: which fits your process"
description: "Three questions and a decision table that tell you whether a process needs a rule-based workflow, a chatbot or an AI agent, and what each costs."
date: 2026-03-19
tags: [AI agents, Automation]
keywords: ["chatbot vs AI agent", "AI agent vs workflow automation", "types of AI automation", "rule-based automation vs AI", "how to choose AI automation"]
cover: ./cover.webp
coverAlt: "Engraving of a railway junction with three diverging tracks and a pointsman at a lever"
---

"AI automation" is sold as one product. In practice it is three different machines: a workflow that follows fixed rules, a chatbot that answers from your knowledge, and an agent that decides and acts. This article gives you three questions and a decision table for choosing between them before you pay for the wrong one.

## Three machines under one name

A **workflow** is a recipe. When this happens, do that, then that. Every step was decided by the person who built it.

A **chatbot** is a well-read colleague at the enquiry desk. It answers questions from the documents you gave it, and it does nothing else.

An **agent** is a junior employee with a goal and a set of tools. It reads the situation, chooses the next step itself and takes it.

The difference that matters is who decides the next step. In a workflow, the builder decided everything in advance. In a chatbot, there is no next step, only an answer. In an agent, the model decides while the work is happening.

The companies that make the models draw the same line. Anthropic's guide to [building effective agents](https://www.anthropic.com/engineering/building-effective-agents) separates workflows, where the steps are fixed in code, from agents, where the model directs its own process. OpenAI's [practical guide to building agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) says a simple chatbot is not an agent, and that when a task does not clearly need one, "a deterministic solution may suffice". Deterministic means the same input always gives the same output.

## Plain automation: fixed steps for stable rules

A workflow connects your tools and moves data between them by rule. A form is submitted, a deal appears in the CRM, a task is created for a manager, a confirmation email goes out. No AI is needed for any of it. Tools such as n8n, Make and Zapier exist for exactly this, and I compare them in [n8n, Make or Zapier: how I choose for each job](/blog/n8n-vs-make-vs-zapier).

The idea is older than computers. The Jacquard loom of 1804 wove its pattern from punched cards, one fixed step after another.

The CRM behind this site has a rule of the same kind: when a deal enters a stage, a task is created. It has no opinions and takes no initiative, which is what I want from it.

![Engraving of an open brass music box showing its pinned cylinder and steel comb](./1.webp)

A workflow can contain an AI step and still be a workflow. Reading a PDF invoice with a model and writing the numbers into a table is one fixed step in a fixed sequence. The model fills in the fields. It does not choose what happens next.

Workflows fit when the input arrives in a known shape (a form, a spreadsheet row, a payment notification) and the rules fit on one page. They struggle when the input is free text, or when the rules grow a new branch every week.

## A chatbot: answers from your knowledge

A chatbot takes a question in ordinary language and writes an answer from material you supplied: a price list, policies, product descriptions, regulations. The technical name for "look it up in my documents first, then answer" is RAG, short for retrieval-augmented generation.

Two of my own projects work this way. The AI consultant on this site answers questions about services, prices and how a project runs, and says that a firm quote still needs me. КадроВед AI, an HR assistant, answers labour-law questions from the text of the regulations.

A chatbot reads and writes. It changes nothing in your systems, which makes it safer than an agent. It is not harmless, because a wrong answer is still your company's answer. In 2024 a Canadian tribunal ordered [Air Canada to compensate a customer](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do) after the chatbot on its website said a bereavement fare could be claimed after the ticket was bought, which the airline's policy did not allow.

Chatbots fit when people ask the same 40 questions in 400 wordings, the answers exist in writing, and a person is available for everything outside that material.

## An agent: a goal, tools and a loop

An agent gets a goal, a set of tools and permission to use them. A tool here is an action the model can call: look up a calendar, create a booking, send an email, issue a refund. [MCP in plain words](/blog/mcp-for-business-owners) explains how those tools get connected.

The agent works in a loop. It reads the situation, picks a tool, looks at the result and decides what to do next, until the goal is met or it gives up and calls a person.

![Engraving of a ship's wheel beside a brass compass binnacle on a wooden deck](./2.webp)

Agents fit work where the path changes from case to case. The same request takes 2 steps for one customer and 7 for another, and nobody can draw the whole flowchart.

That flexibility has a price. An agent makes several model calls per task, so each task costs more to run. Because it chooses its own steps, you cannot test every path before launch, only a large sample of them.

Every tool you hand over is also an action it can take at the wrong moment. I go through the basics in [AI agents for small business: what they do and what they don't](/blog/ai-agents-for-small-business).

## The three questions

To place a process, ask three questions in this order.

1. **Is the input structured?** Structured input has fixed fields: a web form, a row in a table, an order from the shop. Unstructured input is free text, a voice message or a scanned letter.
2. **Are the rules stable?** Stable rules can be written down once and stay true for months. Unstable rules depend on context, exceptions and judgement.
3. **Is a wrong action costly?** A wrong tag on a ticket costs nothing. A wrong refund, a wrong contract clause or a wrong promise to a customer costs money or trust, and some of them cannot be undone.

Structured input and stable rules point to a workflow, whatever the risk. The risk sits in the rules, and you can read them.

Unstructured input with stable answers points to a chatbot, or to a workflow with one AI step that turns the text into fields. The model handles the wording. The rules still decide the action.

Unstructured input and unstable rules are the agent's territory. Here the third question decides how much freedom it gets. Where a wrong action is cheap and reversible, the agent can act alone. Where it is costly, the agent prepares the action and a person approves it.

![Engraving of a miner's safety lamp with wire gauze standing on a rough stone ledge](./3.webp)

A test for the third question: imagine the machine does the wrong thing 1 time in 50. If you would shrug and fix it, automate the action. If you would lose a customer, keep a person on the last step.

## Cost and failure side by side

| | Workflow | Chatbot | Agent |
|---|---|---|---|
| Who decides the next step | The builder, in advance | Nobody, it only answers | The model, during the work |
| Input it handles | Structured fields | Questions in free text | Free text, files, mixed cases |
| Can change your systems | Yes, by fixed rule | No | Yes, by its own choice |
| Running cost | Fixed and low | Per message | Per task, several model calls |
| Typical failure | Stops on unexpected input | A confident wrong answer | A wrong action |
| Testing before launch | Every branch | A list of real questions | Many cases, then monitoring |

The failures differ in how loud they are. A workflow usually stops, and someone notices the queue. A chatbot fails quietly, in a fluent sentence that sounds right. An agent can fail quietly and keep going, which is why its actions need a log that a person reads.

Build cost follows the same order: a workflow is the cheapest to build and to change, and an agent costs the most, mainly in testing and in the guard rails around its tools.

## A decision table with examples

| Process | Input | Rules | Wrong action | Fit |
|---|---|---|---|---|
| Website form to CRM, task and confirmation email | Structured | Stable | Cheap | Workflow |
| Invoice PDFs into an accounting table | Semi-structured | Stable | Caught at review | Workflow with an AI reading step |
| Questions about prices, delivery and policies | Free text | Written down | Moderate | Chatbot with hand-off to a person |
| Booking and rescheduling by chat | Free text | Mostly stable | Reversible | Agent with a short tool list |
| Refunds, contract changes, legal questions | Any | Judgement | Costly | A person, with a draft prepared by AI |

Most real systems mix the three. A chatbot answers the question, a workflow creates the deal, and an agent handles only the conversations that fit neither. The mistake is to hand the whole process to the most powerful machine because it can, in theory, do everything.

## An example with made-up numbers

Take a company that rents out construction equipment. 2 coordinators each spend 15 hours a week on incoming enquiries, and their time costs $30 an hour. That is 2 × 15 × 4.33 = 129.9 hours a month. Call it 130 hours, or $3,900.

The three questions split those hours into three piles.

- **Booking requests from the website form: 60% of the hours, 78 a month.** Structured input, stable rules. A workflow checks availability, creates the booking and sends the confirmation. It takes over 80% of this pile: 62.4 hours.
- **Questions about deposits, delivery and terms: 25%, or 32.5 hours.** Free text, but the answers are written down. A chatbot answers and hands the rest to a coordinator. It takes over 60% of this pile: 19.5 hours.
- **Changes, damage and disputes: 15%, or 19.5 hours.** Unstable rules and costly mistakes. This pile stays with people.

Hours saved: 62.4 + 19.5 = 81.9 a month, which is 63% of the total. At $30 an hour that is $2,457 a month.

![Engraving of a builder's wheelbarrow holding a shovel, a bucket and a coil of rope](./4.webp)

Say the workflow costs $3,500 to build and the chatbot $4,000, and the two together cost $150 a month to run. The net saving is $2,457 − $150 = $2,307 a month. The payback period is $7,500 ÷ $2,307 = 3.3 months.

Nothing in this plan needed an agent. The pile that looks most like agent work, the disputes, is the one where a wrong action costs the most, so it stayed with the coordinators. The sum itself comes from [How to calculate the payback of automation](/blog/automation-payback).

## What the three questions leave out

The questions sort processes. They do not tell you whether a process is worth automating at all, and some work should stay manual for reasons that have nothing to do with technology. I list those in [Processes I would not automate](/blog/processes-not-to-automate).

The labels are also less tidy than my table. Many products sold as agents are chatbots or workflows with a model inside. Ignore the label. Ask who decides the next step and what the thing is allowed to change.

A chatbot is only as good as the documents behind it. If your prices live in three spreadsheets that disagree, the chatbot will pick one. Fix the source before you build the machine.

None of the three removes people. Each one moves them to review, exceptions and judgement.

## The decision rule

Take the simplest machine that fits, in this order.

If the input is structured and the rules fit on a page, build a workflow and stop there.

If people ask questions and the answers are written down, add a chatbot with a clear hand-off to a person.

If the path changes from case to case and a wrong step is cheap to undo, use an agent with a short list of tools and a log.

If a wrong action is costly, let the machine prepare and a person decide, whichever machine it is.

## Common questions

### Is a chatbot an AI agent?

Not by the usual definition. A chatbot answers questions from the knowledge it was given and takes no actions in other systems. It becomes an agent when it gets tools, such as creating a booking, and decides by itself when to use them.

### Do I need AI to automate a process?

Often not. If the input arrives in fixed fields and the rules are stable, a rule-based workflow does the job at a lower cost and behaves the same way every time. AI earns its place when the input is free text, documents or speech.

### Can I start with a workflow and add an agent later?

Yes, and it is the order I recommend. The workflow handles the clean cases from day one and shows you, in its failures, which cases do not fit the rules. Those cases are the specification for a later chatbot or agent.

## The next step

The quickest way to feel the difference is to watch an agent work. The sales agent demo in [the Lab](/lab) shows every tool call as it happens.
