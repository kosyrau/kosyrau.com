---
title: "n8n, Make or Zapier: how I choose for each job"
description: "Compare n8n, Make and Zapier by pricing model, self-hosting, AI features, error handling and upkeep, then pick the right one for each job."
date: 2026-01-24
tags: [Tools, Automation]
keywords: ["n8n vs Make vs Zapier", "n8n vs Zapier", "Make vs Zapier", "best automation platform", "self-hosted n8n", "workflow automation tools"]
cover: ./cover.webp
coverAlt: "Engraving of a canal barge, a railway viaduct and a wagon road leading to one town"
---

n8n, Make and Zapier do the same basic job: they connect the apps a company already uses and move data between them, without a developer writing each connection by hand. They differ in how they charge, where they run and who can keep them running. I work with all 3, and this is how I choose between them for a given job.

## One idea in three shapes

Every automation on these platforms has the same skeleton. A trigger starts it: a form is submitted, an email arrives, a payment clears. Steps follow: look something up, change a format, decide which branch to take. Actions end it: create a deal, send a message, add a row.

The 3 tools dress that skeleton differently.

**Zapier** shows a workflow, which it calls a Zap, as a list of steps from top to bottom. It is the easiest of the 3 to read, and it is built for people who do not think of themselves as technical.

**Make** shows a workflow, which it calls a scenario, as a diagram on a canvas, with modules joined by lines. Branches, loops over a list of items and the reshaping of data are all visible and adjustable. It asks for more attention and gives more control.

**n8n** also uses a canvas, and it sits closest to code. A step can run a script or call any web service directly, and the whole product can run on your own server.

One way to hold the difference in mind: Zapier is a set menu, Make is a kitchen with labelled drawers, and n8n is a kitchen where you may also bring your own knives. All 3 serve dinner.

## How each one charges

The pricing unit matters more than the price, because the unit decides how the bill grows.

**Zapier charges per task.** A task is counted each time a Zap successfully completes an action; the trigger does not count, and neither do the built-in filter and path steps. The free plan gives 100 tasks a month and Zaps of 2 steps. Paid plans start at $19.99 a month, billed annually, for 750 tasks at the time of writing ([Zapier pricing](https://zapier.com/pricing)).

**Make charges per credit.** Credits replaced "operations" as Make's billing unit on 27 August 2025. Most module runs use 1 credit, and some AI features use more. The free plan gives 1,000 credits a month ([Make pricing](https://www.make.com/en/pricing)).

![Engraving of a wooden toll gate across a road beside a small keeper's hut](./1.webp)

**n8n charges per execution.** An execution is one run of the whole workflow, however many steps it has. Cloud plans start at €20 a month, billed annually, for 2,500 executions at the time of writing ([n8n pricing](https://n8n.io/pricing/)). You can also run n8n on your own server, which I come to below.

The consequence is easy to see. A workflow with 1 trigger and 9 actions that runs 1,000 times a month is 9,000 tasks on Zapier, about 10,000 credits on Make and 1,000 executions on n8n. Long workflows are cheap on n8n. Short workflows that rarely run are cheap everywhere.

Prices and plan limits change several times a year. Treat every figure in this article as a snapshot, and check the linked pages before you decide.

## Self-hosting and where the data lives

Zapier and Make are cloud services. Your data passes through their servers on its way between your apps. For most small companies that is acceptable. If you handle regulated data, check where it is processed and ask a professional whether that meets your obligations.

n8n gives a second option. Its Community Edition can be installed on your own server, and its [Sustainable Use License](https://github.com/n8n-io/n8n/blob/master/LICENSE.md) allows use for your own internal business purposes. It is not open source in the strict sense: you may not, for example, resell it to others as a paid hosted service. For running your own company's automations there is no licence fee.

No licence fee is not the same as free. Self-hosting means a rented server, updates, backups and someone who notices when it stops. Docker and Coolify are among the tools I work with, so I count this cost as real and as manageable.

![Engraving of a cast-iron hand pump standing over a stone water trough](./2.webp)

Self-hosting earns its place in 3 cases. The data must stay inside your own infrastructure. The volume is high enough that paying per task hurts. Or the systems you connect cannot be reached from the public internet.

## AI features

All 3 platforms have steps that send text to a language model and get an answer back. All 3 also offer a way to build an agent, which is a step where the model itself decides which connected tool to call. I explained that pattern in the article on [AI agents for small business](/blog/ai-agents-for-small-business).

The dependable use is the plain one: an AI step inside a fixed workflow. Classify an incoming email, pull the fields out of a PDF, draft a reply for a person to approve. The workflow stays predictable, and the model does the one part that needs reading.

AI usage is counted on top of ordinary steps. On Zapier, AI steps can use more than one task. On Make, AI features can use more credits than a normal module. With n8n you usually connect your own account with a model vendor and pay that vendor for usage.

For an agent that talks to customers I want full logs, tests and control over every tool. That pushes me towards n8n or towards code.

## Error handling

A demo shows what happens when everything works. Production is what happens when an app is down, a field is empty or the same event arrives twice. This is where the 3 tools differ most.

**Zapier** keeps a history of runs. Paid plans can replay failed steps automatically and set custom error handling for a step. That is enough for simple flows.

**Make** has the most detailed model. A module can have its own error-handler route, and Make offers 5 kinds of handler: they retry later, skip the item, substitute a value, or stop the run while keeping or undoing the changes made so far ([Make's overview of error handling](https://help.make.com/Overview-of-error-handling)). Failed runs can be stored as incomplete executions, then fixed and resumed.

**n8n** uses an error workflow. This is a separate workflow that starts whenever another one fails and receives the details, so it can alert a person or write the failure to a log ([n8n's guide to error handling](https://docs.n8n.io/flow-logic/error-handling/)). Individual steps can also be set to retry.

![Engraving of a centrifugal governor with two brass balls on a spinning shaft](./3.webp)

Whatever the tool, I add 2 things to every production workflow. The first is an alert that reaches a person in a channel they read. The second is steps that are safe to run twice, so that a retry does not create a second invoice.

## The person who maintains it

The largest cost is not on any price list. It is the person who opens the alert on Monday morning.

Zapier can be looked after by an office manager. Make suits someone in operations with a technical bent. n8n wants a person who is comfortable with data formats and web services and, if you self-host, with servers.

So before comparing features, I ask who will own the workflow a year from now. A tool that is one level too advanced for its owner tends to be switched off at the first error it throws.

Three habits lower the risk on any platform. Name each workflow after what it does. Keep a one-page description of each. And register every account in the company's name, not a contractor's.

## An example with made-up numbers

Take a company that gets 1,400 web leads a month. Each lead runs a workflow of 1 trigger and 6 actions: find the contact in the CRM, create or update it, create a deal, post to the team chat, add a row to a sheet, send a confirmation email.

- Zapier: 6 tasks × 1,400 = 8,400 tasks a month. That fits the 10,000-task tier, listed at $129 a month with annual billing at the time of writing.
- Make: about 7 credits × 1,400 = 9,800 credits a month, since the trigger module counts too. That fits a 10,000-credit plan, listed from $9 a month with annual billing at the time of writing.
- n8n Cloud: 1,400 executions a month. That fits the 2,500-execution plan at €20 a month with annual billing.

On the price lists alone, Zapier costs about 14 times what Make does: $129 ÷ $9 = 14.3.

Now add the owner. Suppose the Zapier version is looked after by the office manager for 1 hour a month at $35. That is $129 + $35 = $164 a month.

Suppose the n8n version needs a specialist for 2 hours a month at $80. That is €20 plus $160, or roughly $180 a month. The cheap tool and the expensive tool now cost about the same.

Then change the volume. At 14,000 leads a month the Zapier workflow needs 6 × 14,000 = 84,000 tasks, which is several tiers up the price list, while the maintenance hours barely move. n8n needs a larger plan too, but one execution still covers all 6 actions.

At low volume, choose by owner. At high volume, choose by pricing unit.

## Code in place of all three

Automation platforms are good at the edges of a business: moving a lead from a form to a CRM, sending a notification, keeping 2 lists in step. I stop using them when the workflow becomes the core.

I switch to code when any of these is true.

- The logic needs automated tests and a version history.
- One run handles hundreds of thousands of records.
- Customers interact with it directly and expect an instant answer.
- The diagram has grown so large that nobody can explain it.

This site is an example of the split. Its CRM is code: a pipeline board, tasks, and a rule that creates a task when a deal enters a stage. It also has an outgoing webhook, which is a message one system sends to another when something happens, so an automation platform can pick up from there. The core is in code and the edges are on a platform.

![Engraving of a blacksmith's anvil with a hammer and tongs resting on it](./4.webp)

The reverse mistake exists too: writing code for a 3-step notification. If a platform does it in 20 minutes, let it.

## What this comparison leaves out

It covers 3 tools because I work with them. Other platforms exist, and one of them may fit your set of apps better.

It does not test speed, and it does not rate individual connectors. The quality of the connector for your particular CRM or accounting system varies from platform to platform. Build one real workflow on a free plan before you commit.

It is also a snapshot. All 3 vendors change their plans and features often.

## The decision table

| Situation | My choice |
| --- | --- |
| A handful of simple automations, and the owner is not technical | Zapier |
| Branches, loops and data reshaping, a tight budget, a technically minded owner | Make |
| Many steps or high volume, with a developer on hand | n8n Cloud |
| Data that must stay on your own infrastructure | n8n, self-hosted |
| Customer-facing logic that needs tests and a version history | Code |
| No clear answer yet | The tool the future owner already knows |

Before choosing any tool, measure the process. A week of logging, as described in [how to measure a process before you automate it](/blog/measure-process-before-automation), gives you the volume, and volume tells you which pricing unit suits you. Then the [payback formula](/blog/automation-payback) tells you whether to build at all.

## Common questions

### Is n8n really free?

The Community Edition has no licence fee when you run it yourself for your own company's internal use. You still pay for a server and for the time of whoever updates and watches it. The cloud version is a paid subscription.

### Which is cheaper, Make or Zapier?

In the example above, Make's list price was about 14 times lower for the same workflow. Zapier can still cost less in maintenance time for a team without technical people. Compare the total: the subscription plus the hours of the person who looks after it.

### Can I move my automations from Zapier to Make or n8n later?

I know of no import that carries workflows from one of these platforms to another. A move means rebuilding each workflow, which is an afternoon for 5 of them and a project for 50. A one-page description of each workflow makes the rebuild much faster.

### Do I need a developer to use n8n?

Not for simple workflows on n8n Cloud. For self-hosting, custom scripts and diagnosing failures you need someone technical, either in-house or on call.

If you have not picked the process yet, the automation plan generator in [the Lab](/lab) gives you a first list to start from.
