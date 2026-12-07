---
title: "Speed to lead: answering a new enquiry within five minutes"
description: "Build an automatic first reply, routing and a follow-up sequence for new enquiries, and work out what slow answers cost you each month."
date: 2026-02-09
tags: [Marketing, Automation]
keywords: ["speed to lead", "lead response time", "respond to leads in 5 minutes", "lead follow-up automation", "automatic lead reply", "CRM lead routing"]
cover: ./cover.webp
coverAlt: "Engraving of a fire station with open doors and a horse-drawn engine standing ready"
---

Most enquiries go to the company that answers first with something useful, and most companies answer hours later. This article shows how to get a reply to every new enquiry within 5 minutes without anyone watching the inbox, and how to work out what slow answers cost you now.

## What the research measured

The best-known study is ["The Short Life of Online Sales Leads"](https://hbr.org/2011/03/the-short-life-of-online-sales-leads), published in Harvard Business Review in March 2011 by James Oldroyd, Kristina McElheran and David Elkington. The authors sent a test enquiry through the websites of 2,241 US companies and timed the answers.

Only 37% of the companies replied within an hour. Another 24% took more than 24 hours, and 23% never replied at all. Among the companies that did reply within 30 days, the average wait was 42 hours.

The second part of the study looked at 1.25 million real leads received by 42 companies. Firms that tried to reach a new lead within an hour were nearly 7 times as likely to have a meaningful conversation with a decision maker as firms that tried an hour later. Against firms that waited 24 hours or longer, the gap was more than 60 times.

The study is from 2011 and it measured US companies, so treat the multiples as a direction, not as a forecast for your business. The mechanism has not aged, though. A person who has just sent a form is still at the screen, and is often filling in the same form on two other websites.

The 5 minutes in the title are a working target, stricter than the hour in the study. The figure comes from an earlier study of sales calls that is mostly quoted second-hand, so I do not repeat its numbers.

## The three parts of a fast reply

A fast reply is three separate jobs, and only the first one has to be instant.

1. **Acknowledgement.** Within a minute, the person learns that the enquiry arrived, what happens next and when.
2. **Routing.** The enquiry lands in front of the right person, with everything needed to make the call.
3. **Follow-up.** If the first attempt does not reach the customer, the next attempts happen on schedule without anyone having to remember them.

Think of the host at a restaurant door. You will wait 10 minutes for a table if someone greeted you in the first 10 seconds and told you how long it would be. You will leave after 3 minutes if nobody looked up.

![Engraving of a glowing horseshoe held in tongs on a blacksmith's anvil](./1.webp)

The system is the host. It greets, takes the name and tells the truth about the wait. The meal is still cooked by people.

## The four steps

### Step 1: one door for every channel

Enquiries arrive through a website form, a phone call, an email, a chat window and the lead forms inside Google and Meta ads. The usual problem is that each channel has its own inbox and its own habits, so the form gets an answer in 10 minutes and the missed call gets one tomorrow.

The first step is to make every channel create the same record in one place: a CRM, the system where every enquiry and every deal is written down. Each record needs the same 5 fields: who, how to reach them, what they asked, where they came from and the exact time.

The plumbing is a set of small connections. A form sends a webhook, which is a message one program sends another the moment something happens. A missed call creates the same record through your phone provider. I build these connections with n8n, Make or Zapier, and I have described [how I choose between the three](/blog/n8n-vs-make-vs-zapier).

The time stamp matters more than it looks. Without the moment of arrival and the moment of the first reply in one record, you cannot measure response time.

### Step 2: the automatic first reply

The first reply is sent by the system, in the channel the person used, within a minute. A form gets an email and, where the person gave a mobile number and agreed to be texted, a short text message. A missed call gets a text: "Sorry we missed you. We will call back within 15 minutes. Reply here if writing is easier."

A good first reply does 4 things:

- confirms that the enquiry arrived and repeats what was asked, so the person sees it was read;
- names who will be in touch and gives an honest time window;
- offers one useful thing now: a price range, a preparation checklist or a link to book a call;
- says how to answer, so the conversation can start from the customer's side.

Write two versions. The working-hours version promises a call within minutes. The evening version says plainly that the office is closed and names the hour of the call next morning.

Do not dress the system up as a person. A message signed "Anna" that cannot answer a follow-up question spends the trust the speed just earned. An honest line is enough: "This is an automatic confirmation. A manager will call you."

### Step 3: routing to a person

The system now has minutes to put the enquiry in front of someone who can talk. Routing rules decide who that is: by service, by area, by language, by size of job, or in turn.

The notification must be enough to act on without opening a laptop. It carries the name, the phone number, the request in the customer's own words and the source, all in one message on the phone. If the manager has to log in somewhere to find the number, the 5 minutes are gone.

![Engraving of a wooden signpost with three blank arms at a country crossroads](./2.webp)

Three rules keep routing honest. Each enquiry has one owner by name, never "the team". The CRM creates a task with a deadline the moment the enquiry arrives. If nobody takes it within a set time, say 10 minutes, it goes to a second person or to the owner of the business.

The CRM I built for this site has a rule of this kind: when a deal enters a stage, a task is created. It removes the most common cause of a slow reply, which is that everyone assumed someone else had it.

### Step 4: the follow-up sequence

Many people do not pick up the first call. The value of the system shows in what happens next, because the second and third attempts are the ones people forget.

| When | Channel | Who | What it says |
| --- | --- | --- | --- |
| Within 1 minute | Email or text | System | Enquiry received, who will call and when |
| Within 5 minutes | Phone call | Person | The real conversation |
| After 1 hour | Call, then text | Person, then system | "We tried to reach you. When is a good time?" |
| Next morning | Email | System | The useful thing again, plus a booking link |
| Day 3 | Phone call | Person | A second real attempt |
| Day 7 | Email or text | System | "Should I close your request?" |

Two stop rules matter as much as the steps. The sequence ends the moment the customer answers through any channel, so nobody gets a reminder an hour after a pleasant call. An opt-out is final for every channel at once.

## What the system sends and what a person says

The split I use: the system handles facts and timing, a person handles judgement and anything that can go wrong.

| The system does | A person does |
| --- | --- |
| Confirms receipt and sets expectations | Gives the quote and explains it |
| Asks 2 or 3 fixed qualifying questions | Handles objections and unusual requests |
| Offers times for a call or a visit | Delivers bad news: no free dates, a higher price |
| Sends reminders and records every step | Answers complaints |
| Assigns, escalates and closes tasks | Decides when to stop chasing |

An AI agent can move part of this boundary. It can ask the qualifying questions as a conversation and book the call. I describe where that works in the article on [what AI agents do for a small business](/blog/ai-agents-for-small-business), and the [Lab](/lab) has a sales agent demo for a made-up cleaning company where every step the agent takes is shown.

![Engraving of a handkerchief with a knot in one corner beside a pair of gloves](./3.webp)

I have built marketing and communication automation for moving companies, among them [Boosted Movers](/work/boosted-movers) and Dependable Movers. Moving is a typical case where speed matters: someone planning a move can write to several companies in one evening, and the quotes are easy to compare.

## An example with made-up numbers

Take a made-up moving company. It receives 120 enquiries a month, and an average job brings $900. Half of the enquiries get a call within the hour. The other half arrive in the evening or on busy days and get a call the next day.

Suppose the CRM shows these close rates, meaning the share of enquiries that become jobs:

- 60 fast enquiries close at 22%: 60 × 0.22 = 13.2 jobs.
- 60 slow enquiries close at 8%: 60 × 0.08 = 4.8 jobs.
- Together: 18 jobs and $16,200 a month.

Now every enquiry gets a reply within 5 minutes. Be careful with the forecast and assume the slow half rises to 15%, not to 22%, because some of those people wrote late at night and had already chosen.

- Slow half after the change: 60 × 0.15 = 9 jobs, which is 4.2 jobs more.
- Extra revenue: 4.2 × $900 = $3,780 a month.
- Extra margin at 40% after crew and truck costs: $3,780 × 0.4 = $1,512 a month.
- Minus $60 a month for text messages and tools: $1,452.
- A $3,500 build pays back in 3,500 ÷ 1,452 = 2.4 months.

Every percentage here is invented. Your own come from three columns in the CRM: the time of the enquiry, the time of the first reply and whether it became a sale. Split last quarter's enquiries into fast and slow, and compare the two close rates. If the columns do not exist yet, the article on [measuring a process before you automate it](/blog/measure-process-before-automation) shows how to collect them.

## What speed does not fix

Speed does not repair a weak offer or the wrong audience. If the ads bring people who cannot afford the service, a fast reply delivers the same no, sooner.

A fast wrong answer is worse than a slower right one. The automatic part must never invent a price, a date or a promise. It states only what is always true and hands the rest to a person.

![Engraving of a torn fishing net on a wooden frame with fish slipping through](./4.webp)

The study shows that fast firms qualify more leads. It does not prove that speed alone causes the whole difference, since a company that answers fast probably does other things well too. Your own two close rates are better evidence than any published multiple.

Text messages and calls are regulated, and the consent rules differ by country. Check the current rules or ask a lawyer before the first automatic text goes out.

## A decision rule

Take last month's enquiries and find the median time to the first reply during working hours. The median is the middle value: half of the replies were faster, half were slower.

- **Over an hour, and you pay for leads through ads:** automate this before anything else.
- **Under 15 minutes already:** skip the first reply and build only the follow-up sequence.
- **Fewer than 10 enquiries a month:** a notification on the phone and a saved template are enough.
- **Most enquiries arrive outside working hours:** build the automatic reply and a morning task list first.

## Common questions

### What is a good lead response time?

Under 5 minutes during working hours is a sound target for a form or a missed call. The Harvard Business Review study measured a large drop between the first hour and the second, so an hour is the outer limit.

### Does an automatic reply count as a response?

It counts as an acknowledgement, and that is useful on its own: the person stops wondering whether the form worked. It does not replace the conversation.

### Is it better to reply by text message or by email?

Reply in the channel the person used, and add a text message when they gave a mobile number and agreed to receive texts. A text is read sooner, and an email holds more detail. For a missed call, a text is the natural answer.

## The next step

If the response time in your own CRM export is longer than you expected, the first reply, routing and follow-up are a typical job for an [Automation Sprint](/services).
