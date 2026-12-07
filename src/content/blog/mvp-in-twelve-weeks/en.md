---
title: "An MVP in six to twelve weeks: scope, stack and what to cut"
description: "Scope a first product version that ships in 6 to 12 weeks: what goes in, what gets cut, a week-by-week plan and the mistakes that add months."
date: 2026-03-12
tags: [Build, SaaS]
keywords: ["how to build an MVP", "MVP timeline", "MVP scope", "MVP development cost", "SaaS MVP checklist", "minimum viable product plan"]
cover: ./cover.webp
coverAlt: "Engraving of a small boat on a slipway beside the ribs of a larger ship"
---

The surest way to turn a 3-month first version into a year is to leave nothing out. This article shows how I scope a first version that ships in 6 to 12 weeks: what goes in, what is cut, what each week is for and which mistakes add months.

## One user, one job, one path to payment

MVP stands for minimum viable product. Eric Ries, who made the term popular, [defined it in 2009](https://www.startuplessonslearned.com/2009/08/minimum-viable-product-guide.html) as the version of a new product that lets a team learn the most about its customers, with evidence, for the least effort.

In plain words, an MVP is a test with a checkout. It exists to answer one question: will a specific kind of person pay to get a specific job done? Everything that does not help answer that question can wait.

So the scope of a first version fits in one sentence with three blanks:

> **One user** can **do one job** and **pay for it one way**.

For [SubmitPilot](/work/submitpilot), a service I built, the first two blanks read: a startup orders submissions to directories, with a product description adapted to each one, and gets a report. There is one user and one job. Whatever else the product could do is absent from the sentence, and that is the point of writing it.

The sentence does most of the cutting for you. A feature that serves a second kind of user fails it. A feature that supports a second job fails it. A second way to pay fails it. Each of them may be a good idea, and each belongs on a list called "later".

If you cannot fill in the blanks, the work at hand is choosing, not building. In my six-step framework, the first three steps, Discover, Identify and Design, happen before a line of code is written, and this sentence is where they end up.

## What is in and what is cut

Five things are in every first version I scope. They are the core feature, sign-in, payment, analytics and an admin page.

The core feature is the job from the sentence, working from start to finish. Sign-in lets the product remember who the user is. Payment is the proof that the job is worth money. Analytics here means 3 to 5 recorded events along the path to payment, enough to see where people stop. The admin page is a plain screen where you see users, orders and errors without asking a developer to open the database.

The admin page is the first candidate for cutting, and I keep it. [КадроВед AI](/work/kadroved), an HR assistant I built, has an admin panel next to its calculators and document generation, because somebody has to run the product after launch.

| Area | In the first version | Cut until there is a reason |
| --- | --- | --- |
| Users | One kind of user | Teams, roles, permissions |
| Sign-in | Email sign-in from a ready-made service | A custom login system, company-wide login |
| Core feature | The one job, start to finish | The second and the third job |
| Payment | One price, one hosted checkout page | Plans, coupons, trial logic |
| Analytics | 3 to 5 events on the path to payment | Dashboards and custom reports |
| Admin | One plain page: users, orders, errors | A full back office |
| Platforms | A web app that also works on a phone | Native mobile apps |
| Languages | One | Translations |
| Design | A clean standard set of components | A custom design system, animation |
| Integrations | The one the job cannot run without | All the others |

"Until there is a reason" has a precise meaning. A cut feature comes back when paying users ask for it, or when its absence visibly stops a sale. A feature that you alone miss stays on the list.

![Engraving of pruning shears lying beside a heap of cut branches and a trimmed tree](./1.webp)

Cutting is uncomfortable because every item on the right was somebody's favourite. It helps to remember that the right-hand column is a queue, with the order decided later by people who paid.

### An example with made-up numbers

Take a made-up product: an online booking tool for dog groomers. The sentence is "a salon owner takes bookings online and pays a monthly fee by card". The founder's full wish list, estimated in working days, looks like this.

In the first version:

- Booking calendar with email reminders: 15 days.
- Sign-in: 2 days.
- Payment: 4 days.
- Admin page: 4 days.
- Analytics: 1 day.
- Testing with real users, fixes and launch: 9 days.

That is 15 + 2 + 4 + 4 + 1 + 9 = 35 days, or 35 ÷ 5 = 7 weeks.

Cut:

- Mobile app: 30 days.
- Staff accounts with roles: 8 days.
- Text message reminders: 5 days.
- A second language: 6 days.
- A connection for other software, called an API: 7 days.
- Custom reports: 8 days.

That is 30 + 8 + 5 + 6 + 7 + 8 = 64 days, or 12.8 weeks. The whole list would take 35 + 64 = 99 days, close to 20 weeks, and the founder would learn whether salons pay 13 weeks later.

The same example shows what the test is looking for. Say the build costs $9,000, the fee is $29 a month and hosting costs $40 a month. With 30 paying salons, the product brings 30 × $29 = $870, minus $40 is $830 a month, and the build pays back in 9,000 ÷ 830 = 10.8 months. Whether 30 salons will pay is exactly what the first version is there to find out.

## The week-by-week plan

My AI Product Build runs from 6 to 12 weeks, with a fixed price agreed before work begins. The stages are the same at both ends of the range. A harder core feature stretches the middle.

| 6-week build | 12-week build | What happens | What you see at the end |
| --- | --- | --- | --- |
| Week 1 | Weeks 1-2 | Scope sentence, the user's path on paper, the list of data to store, the riskiest part named | A one-page scope and clickable screens |
| Week 2 | Weeks 3-4 | The riskiest part is built first | Evidence that the hard thing works |
| Weeks 3-4 | Weeks 5-8 | Core feature from start to finish, sign-in | You do the job yourself on a test address |
| Week 5 | Weeks 9-10 | Payment, admin page, analytics | A real payment goes through |
| Week 6 | Weeks 11-12 | 5 real users, fixes, launch, handover | A live product, with code and accounts in your name |

Two choices in this plan are deliberate. The riskiest part comes first, because a risk found in week 2 costs a conversation and the same risk found in week 10 costs the launch date. In an AI product the riskiest part is nearly always the AI feature itself, so it is tested on real inputs before anything is built around it.

![Engraving of five stone steps leading up to a plain wooden door](./2.webp)

The second choice is that you see something working at the end of every stage. A plan that shows nothing until the last week hides its problems until the last week.

## Stack choices

The stack is the set of technologies a product is built from. For a first version I follow four rules, and none of them names a brand.

**Common and well documented.** After the final payment the code, the accounts and the documentation belong to the client, so another developer must be able to pick the product up. Popular tools make that possible. Unusual ones tie you to whoever chose them.

**Web first.** A web app that works in a phone browser reaches every device with one set of code. Native apps are for jobs that live on the device. [Dotwatt](/work/dotwatt), my macOS app, is native, written in Swift and SwiftUI, because it manages battery charging on Apple Silicon Macs and a web page cannot do that.

**Rent what is not your product.** Sign-in, payment, email sending and file storage are solved problems with ready-made services. With a payment provider's hosted checkout page, card details never touch your system. Sales tax and invoicing rules differ by country, so check the current rules or ask an accountant before the first sale.

![Engraving of an open carpenter's toolbox holding a plane, a saw and a mallet](./3.webp)

**Easy to leave.** The AI model is reached through its API, and its name sits in a setting, so a switch between vendors is a change of configuration. The hosting should be equally portable.

AI coding tools shorten the building. They do not make the scope decisions, as I explain in [vibe coding for founders](/blog/vibe-coding-for-founders).

## Mistakes that add months

1. **A second kind of user.** "And the salon's staff can also log in" doubles the screens and brings permissions with it.
2. **Payment left to the end.** The path to payment is the thing under test. Building it last means finding its problems last.
3. **Building what can be rented.** A home-made login or billing system takes weeks and tests nothing about the idea.
4. **No single decision maker.** When every screen goes to a committee, each week of work waits for a week of opinions.
5. **Adding without removing.** A new idea during the build either replaces something of equal size or goes on the "later" list.
6. **Polish before users.** Weeks spent on visual detail before 5 people have tried the product are spent on guesses.
7. **The AI part tested last.** If the feature depends on a model, its quality on real inputs decides everything, and it should be known in week 2.

## What a first version cannot do

It shows whether some people pay. It does not show how large the market is, and it does not bring the customers. Finding the first 10 users is separate work, and it starts before week 1.

It is not built for 100,000 users. Parts of it will be rewritten when the product grows, and that is a sign of success, not of bad engineering.

![Engraving of a single market stall with a striped awning and a few crates](./4.webp)

Some products do not cut down this far. A marketplace has two kinds of user by nature. A product in health or finance carries compliance work on top of the build, and needs professional advice before the scope is set. Anything with hardware follows its own calendar.

An AI feature is also never finished at launch. Its answers need checking on real cases for as long as the product lives.

## A decision rule

- **Build** when you can write the scope sentence, name 10 people who have the problem and have talked to at least 5 of them.
- **Test more cheaply first** when the job can be done by hand behind a form, a spreadsheet and an automation tool. A month of that teaches more than a month of building. My comparison of [n8n, Make and Zapier](/blog/n8n-vs-make-vs-zapier) covers the tools.
- **Do not build yet** when you cannot choose between two users or two jobs. An hour spent on that choice is cheaper than any code.

## Common questions

### How long does it take to build an MVP?

For a product with one user, one job and one path to payment, 6 to 12 weeks is realistic, and that is the range of my own build service. When a first version takes much longer, the cause is usually added scope, not slow coding.

### How much does an MVP cost?

My AI Product Build starts from $9,000, and the price is fixed before work begins. Offers elsewhere vary widely, so compare what is included: who owns the code and the accounts after the last payment, and whether payment, analytics and an admin page are part of the scope.

### What features should an MVP have?

Five: the core feature that does the one job, sign-in, payment, basic analytics and a plain admin page. Everything else waits until paying users ask for it.

### Should I build an MVP with no-code tools or custom code?

No-code tools are a good way to test demand when the job can be delivered by hand behind a form and an automation. Custom code is the right choice when the software itself is the product: when it needs an AI feature of its own, speed or access to the device.

## The next step

The scope, the stages and the prices of the AI Product Build are on the [services page](/services).
