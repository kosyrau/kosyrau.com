---
title: "Why AI projects stall: seven causes and how to avoid them"
description: "Seven reasons AI projects stall in small and mid-sized companies, the symptom of each, and six lines to write down before you pay for a build."
date: 2026-07-13
tags: [Automation, AI]
keywords: ["why AI projects fail", "AI pilot failure", "AI implementation mistakes", "AI adoption problems", "AI project checklist"]
cover: ./cover.webp
coverAlt: "Engraving of a half-built wooden ship standing idle on a shipyard slipway"
---

Most AI projects that stall do not fail loudly. They slow down, miss a date, and stop being mentioned in meetings. This article lists the seven causes I watch for, the symptom of each, the fix, and the step of my process where it should be caught.

## What the research says

In 2024 researchers at RAND interviewed 65 experienced data scientists and engineers about why AI projects fail. [Their report](https://www.rand.org/pubs/research_reports/RRA2680-1.html) notes that by some estimates more than 80% of AI projects fail, about twice the rate of IT projects without AI, and it names five root causes.

In the first, the people involved misunderstand the problem to be solved, or explain it badly to the team. In the second, the organisation lacks the data for the job. The other three are a focus on the newest technology instead of the problem, weak infrastructure, and tasks that are too hard for AI.

In July 2024 Gartner [predicted](https://www.gartner.com/en/newsroom/press-releases/2024-07-29-gartner-predicts-30-percent-of-generative-ai-projects-will-be-abandoned-after-proof-of-concept-by-end-of-2025) that at least 30% of generative AI projects would be abandoned after the proof of concept by the end of 2025. The reasons it named were poor data quality, weak risk controls, rising costs and unclear business value.

The 80% figure is an estimate that the report quotes, so read it as a direction and not as a measurement. The more useful finding is that almost none of the causes sit inside the model. They sit in the choice of problem, the data and the organisation around the project.

The pattern is older than software. Work on Charles Babbage's Difference Engine [halted in 1832](https://www.computerhistory.org/babbage/engines/) after a dispute with his engineer, and government funding ended in 1842. The causes on record are a quarrel and a budget.

## The seven causes at a glance

My own list is longer than RAND's because it follows a project in time, from the first conversation to the months after launch. I work in six steps: Discover, Identify, Design, Build, Optimize and Scale. The first three happen before a line of code is written, and that is where most stalls can be prevented.

| # | Cause | Symptom | Step where it is caught |
|---|-------|---------|-------------------------|
| 1 | No single process chosen | "We want AI in the company" | Identify |
| 2 | No numbers before the build | Nobody can say what success pays | Design |
| 3 | Bad or missing data | The demo works, real files do not | Discover |
| 4 | No owner on the client side | Questions wait for weeks | Build |
| 5 | Aiming for 100% | The launch date keeps moving | Design |
| 6 | Nobody trained | The team keeps the old way | Build |
| 7 | Nothing measured after launch | Nobody knows if it works | Optimize |

Scale is missing from the table on purpose. It is the step where a working process is copied to the next one, and nothing should reach it until the first seven rows are dealt with.

## Before the build: three causes

### No single process chosen

The symptom is a goal that names a technology and no task: "use AI in sales", "add an assistant", "automate the back office". A team with that goal spends its first month comparing tools, and there is nothing to test the tools against.

The fix is to choose one process with a clear first step and a clear last step. An order arrives by email and ends as a record in the CRM. A supplier invoice arrives and ends as a posted entry.

This belongs to Identify, the step where I mark where money, time and opportunities leak and pick the one leak to close first. If you are not sure which to pick, I listed [twelve processes to automate first in a service business](/blog/processes-to-automate-first).

### No numbers before the build

The symptom is that nobody can say what the project will return, so every later decision becomes a matter of taste. When the budget is questioned in the third month, there is no figure to defend it with.

![Engraving of a folding rule and brass dividers lying on a rolled plan](./1.webp)

The fix takes four numbers: the people who do the task, the hours each spends on it per week, the hourly cost of that time, and the share a system can take over. The [payback formula](/blog/automation-payback) turns them into months. If you do not know the hours, [measure the process](/blog/measure-process-before-automation) for a week or two before anyone quotes a price.

This is Design: the fix is designed, and its return worked out, before anyone builds.

### Bad or missing data

The symptom is a demo that works on 5 tidy samples and breaks on real files: scans taken at an angle, three spellings of one customer, prices that exist only in a manager's head. RAND lists missing data among its five root causes, and Gartner puts poor data quality first among its reasons.

The fix is dull and cheap. During Discover, when I learn how the business actually runs, I ask for 20 to 50 real examples of the input, the ugly ones included, and for the place where the correct answer is stored today.

If the correct answer lives only in a person's memory, the first project is to write it down. The AI comes second.

## During the build: two causes

### No owner on the client side

The symptom is waiting. The builder asks what should happen to an order without a delivery address, and the answer arrives 9 days later from someone who was not at the first meeting. One question like that costs little. A project has dozens of them.

![Engraving of an empty wooden sentry box beside a closed barrier gate](./2.webp)

The fix is one named person inside the company who knows the process, can decide how exceptions are handled, and has a few hours a week set aside for the project. It should be the person who runs the process, and not simply the person who knows most about computers.

This belongs to Build, and I ask for the name before the build starts.

### Aiming for 100%

The symptom is a launch date that keeps moving because of rare cases: the customer who still orders by fax, the invoice in two currencies, the form that changes once a year. Each case is real, and each one adds a week.

For rule-based work with documents and data entry, a realistic share for a system is 60-80%. The rest stays with people as review and exceptions. That is how the system is meant to work, and I described [what stays with people after automation](/blog/human-in-the-loop) in a separate article.

The decision is made in Design, when the scope is written down: which cases the system handles, and which ones it passes to a person with a note. The pressure to reopen that decision arrives in Build, usually in the form of one more exception. The owner is the person who says "later".

## After launch: two causes

### Nobody trained

The symptom is a working system and an unchanged team. The managers still copy orders by hand "to be safe", and the new screen is opened once a week. A system that nobody was shown how to use is a very expensive screensaver.

The cause is ordinary: the system changes someone's working day, and few people enjoy that as a surprise.

The fix is small. Walk through the new flow for 30 minutes with the people who will use it. Give them one page that says what the system does and what to do when it is wrong. Name a date after which the old way is switched off.

I count all of this as part of Build, because a launch that skips it only delivers software.

### Nothing measured after launch

The symptom is the question "is it working" answered with a shrug. Without a baseline from before the build, nobody can tell a system that saves 90 hours a month from one that saves 9.

![Engraving of a brass pressure gauge with a blank dial mounted on a pipe](./3.webp)

The fix is to keep the numbers you used to approve the project and read them again 30 and 90 days after launch: the hours still spent on the task, the share of cases handled without a person, and the errors found at review.

This is Optimize, the step where whatever underperforms is measured and fixed. Only a process that has passed it is worth copying to the next one, and that copying is Scale.

## An example with made-up numbers

Take a wholesale company where 4 people each spend 12 hours a week typing orders from email into the order system. Their time costs $30 an hour.

That is 4 × 12 × 4.33 = 207.84 hours a month on one task. A system that takes over 70% saves 207.84 × 0.7 = 145.5 hours, or 145.5 × $30 = $4,365 a month. A build that costs $9,000 pays for itself in 9,000 ÷ 4,365 = 2.06 months, so a little over 2.

Now add cause number 5. Halfway through, the team decides the system must also handle the rare order types before launch, and aims for 95%. That adds 4 months to the build.

The extra 25 points of coverage are worth 207.84 × 0.25 = 51.96 hours, or 51.96 × $30 = $1,559 a month. The 4 months of delay cost 4 × $4,365 = $17,460 in savings that never arrived. At $1,559 a month, the extra coverage needs 17,460 ÷ 1,559 = 11.2 months just to win back the delay, and that is before the cost of building it.

The same work in a different order looks better. Launch at 70% in the first month. For 3 months, count the exceptions that people handle by hand. Then add the two most frequent ones as a second small project, with real counts on the table instead of guesses.

## What this list leaves out

The list describes projects that automate a known process in a small or mid-sized company. It says little about research projects, where nobody knows in advance if the task can be done at all. RAND's fifth cause lives there: some problems are still too hard for AI.

It also leaves out causes from outside the project: a budget cut, a vendor that changes its prices or its product, a key person who leaves. You cannot design those away. You can keep the project small enough that one of them does not sink it.

Some projects should stall. If the numbers in Design show a payback of 3 years, stopping is the right result, and it cost a few days of thinking and no build.

Last, the list is my working checklist and not a study.

## A decision rule before you start

Write one line for each of these six points:

1. The process: where it starts and where it ends.
2. The payback in months, from the four numbers.
3. The data: 20 real examples, and the place where the correct answers are kept.
4. The owner: a name, and the hours per week that person has for the project.
5. The share that stays with people, and who reviews it.
6. The numbers you will read 30 and 90 days after launch.

If all six lines are filled in and the payback is under a year, build. If two or more are blank, do not build yet. The blanks are the work of Discover, Identify and Design, and they are cheaper to fill in on paper than in code.

![Engraving of a row of six hooks holding five iron keys, the last hook empty](./4.webp)

If the payback is over two years, automate something else first.

## Common questions

### Why do most AI projects fail?

According to the RAND interviews, mostly for reasons around the model and not inside it: the wrong problem, missing data, a focus on technology, weak infrastructure, or a task that is too hard. In smaller companies I would add two more: no owner on the client side, and nothing measured after launch.

### How long should a first AI project take?

Short enough that one process is live while people still care about it. I scope a first automation as one process, end to end, in 2 to 4 weeks. If the plan needs 6 months before anyone uses anything, the scope is too wide.

### How much of a process can AI automate?

For rule-based work with documents and data entry, 60-80% is a realistic range. The remainder is review and exceptions, and it stays with people. Plan for that share from the start, and the launch date stops moving.

### Who should own an AI project inside the company?

The person who runs the process today, with the authority to decide how exceptions are handled. IT staff or an outside builder can do the technical work, but they cannot decide what a correct order looks like.

If you have a process in mind, start with the second line of the checklist: put its four numbers into the [payback calculator](/lab#roi) and see how many months come out.
