---
title: "More Google reviews without breaking the rules"
description: "What Google's review policy allows and forbids, when and how to ask, and how to automate the request and the replies without risking your profile."
date: 2026-07-29
tags: [Marketing, Automation]
keywords: ["how to get more Google reviews", "Google review policy", "review request automation", "respond to Google reviews", "review gating", "reputation management"]
cover: ./cover.webp
coverAlt: "Engraving of a village inn on a market square with two travellers at the door"
---

A satisfied customer rarely thinks of leaving a review unless someone asks at the right moment. The shortcuts, such as a discount for five stars or a form that sends only happy customers to Google, are against Google's rules. This article covers what is allowed, when and how to ask, and how to automate the request and the replies.

## What Google allows and forbids

Google's [policy for content on Maps](https://support.google.com/contributionpolicy/answer/7400114?hl=en) starts from one idea: a review should reflect a genuine experience at a business. Asking for such reviews is allowed. Trying to influence who writes them, or what they say, is where the bans begin.

| Practice | Under Google's policy |
|---|---|
| Asking every customer for an honest review | Allowed |
| Sharing your review link or QR code | Allowed |
| Replying to reviews, good and bad | Allowed, and Google recommends it |
| A discount, gift or payment in exchange for a review | Not allowed |
| An incentive to change or remove a negative review | Not allowed |
| Asking only the customers you expect to be happy | Not allowed |
| Discouraging or blocking negative reviews | Not allowed |
| Pressing customers to review while they are on your premises | Not allowed |
| Review quotas for staff, or scripts for what a review should say | Not allowed |
| Reviews from staff, former staff, relatives or competitors | Not allowed |

Two rows catch honest businesses most often. The first is the incentive. It does not matter that you ask for "any review, good or bad": a reward for posting is banned in itself.

The second is known as review gating. A survey asks "how did we do", then sends the people who answer 5 to Google and the others to a private feedback form. It feels sensible, and it is exactly the selective asking that the policy forbids.

The penalty goes beyond the single review. Google says it removes reviews that break the policy, and it can [restrict the whole profile](https://support.google.com/business/answer/14114287?hl=en): no new reviews for a period, existing reviews hidden for a period, and a public notice that fake reviews were removed.

There is law on top of the platform rules. In the United States, the Federal Trade Commission's [rule on consumer reviews](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers) has been in effect since 21 October 2024. Among other things it bans fake reviews and incentives tied to a particular sentiment. Google's own rule is stricter, since it allows no incentive at all.

Other countries have their own rules, and I am not a lawyer, so check the current ones or ask a professional.

## When and how to ask

The best moment is just after the customer has seen the finished result. The boiler works, the kitchen is installed, the parcel is open. A request sent 3 weeks later competes with everything else in the inbox. A request sent before the work is finished asks for an opinion the customer does not have yet.

Ask everyone, with the same words. That is the rule, and it also makes the process simple, because there is no filter to build and no judgement to make about who is "safe" to ask.

Keep the message short, send it from a named person, and put the direct link in it. Your Business Profile has a review link and a QR code for this purpose, and Google's [tips for getting more reviews](https://support.google.com/business/answer/3474122?hl=en) point to both. Here is a made-up example:

> Hi Anna, this is Mark, the plumber who fitted your boiler today. Thank you for having us. If you have two minutes, an honest review helps other people decide: [link]. Whatever you write, we read it.

The message does not mention stars, and it does not suggest what to write. Both would be attempts to shape the review.

![Engraving of an open guest book on a lectern with a quill in an inkwell](./1.webp)

Asking in person is fine too. A technician can say "we would be glad of a review" and leave a card with the QR code. What the policy rules out is pressure: standing next to the customer until the review is posted.

## The automated request

A review request is a good task to hand to a machine, because it is the same small action after every job and people forget it on busy days. Four decisions define it.

1. **The trigger.** One event in your system that means "done": the job is marked complete, the invoice is paid, the order is delivered. If no system records that moment, fix that first.
2. **The channel.** Use the one you already use with that customer: a text message for field services, email for online orders. Rules on consent for marketing messages differ by country, so check the ones that apply to you.
3. **The timing.** A few hours after the trigger, in daytime. Not at 11 pm, and not while the technician is still in the hallway.
4. **One reminder.** After 3 to 5 days, to the people who have not opened the link. Then stop. A second reminder turns a request into nagging.

Around those four, I would add a few guards:

- one request per customer in 6 or 12 months, so regular customers are not asked after every visit;
- an immediate stop when someone opts out;
- a log of every request: who, when, which channel, and whether the link was opened.

One case needs care. If a customer has an open complaint, the job is not complete, so the trigger has not fired. When the complaint is closed, the request goes out as it does for everyone else, whatever the outcome was.

Delaying is honest. Removing unhappy customers from the list is gating.

The setup is modest. The job system or CRM sends the event, an automation tool waits and sends the message, and a text or email service delivers it. I wrote about [how I choose between n8n, Make and Zapier](/blog/n8n-vs-make-vs-zapier) for jobs like this one. It is the same pattern as [answering a new enquiry within five minutes](/blog/speed-to-lead): an event, a short delay, a message.

![Engraving of a postman's leather satchel hanging on a hook with letters showing](./2.webp)

You will not get a clean report of which request produced which review. You can count opened links. The review itself appears under the customer's Google name, which may not match your records.

## Replies with AI drafts and human approval

Google encourages owners to reply. Its help page on [managing reviews](https://support.google.com/business/answer/3474050?hl=en) says that a reply is posted publicly under the review, that the reviewer is notified, and that replies must follow the same content policies. The tips page adds that replies should be short, should not be one generic thank-you pasted everywhere, and should not carry offers or promotions.

Writing 20 different short replies a month is the kind of task that slips. AI is useful here as a drafting step. I worked on [ReviewBooster AI](/work/reviewbooster), a platform that collects customer reviews and drafts replies with AI.

The pattern I recommend has four steps. A new review arrives. A draft is written from the text of the review and a short fact sheet about the business: its name, its services, its tone, who signs.

A person reads the draft, edits it and approves it. Only then is it posted.

Some rules for the draft:

- it refers to something specific in the review;
- it contains no private details: no address, no price paid, no description of the job;
- it contains no offers;
- for a review of 3 stars or fewer, it is only ever a draft for the owner.

The approval step is there because a reply is public and stays public. A draft can thank someone for a service you do not offer, or apologise for something that did not happen. This is the general rule about [what stays with people after automation](/blog/human-in-the-loop). For positive reviews the approval can be one sitting a day, and that is where the time is saved.

## A bad review

Sooner or later one arrives. A calm sequence helps:

1. Do not reply in the first hour. Reply within one or two working days.
2. Check your own records: what was ordered, what was done, who was there.
3. Reply in public, briefly. Thank the person, acknowledge the problem, say one concrete thing, and give a name and a direct contact so the rest can happen in private.
4. If the complaint is fair, fix the cause.
5. If the review breaks Google's policy, for example it is spam or is about another business, [report it](https://support.google.com/business/answer/4596773?hl=en). Google asks owners not to report a review only because they disagree with it.
6. Never offer anything in exchange for changing or deleting it.

A customer can edit their own review after you have solved the problem. That is their decision, and the reply you wrote stays useful either way: future customers read how you behave when something goes wrong.

![Engraving of a cracked china teacup mended with metal staples on a saucer](./3.webp)

A few critical reviews are not a disaster. Google's own tips say that a mix of positive and negative feedback often looks more trustworthy than a perfect row.

## An example with made-up numbers

Take a home-service company that completes 150 jobs a month. Today the technicians mention reviews when they remember, and the profile gets 4 new reviews a month.

With the automated request, 150 messages go out. Assume 12% of customers leave a review after the first message: 150 × 0.12 = 18 reviews. The reminder goes to the other 132, and 5% of them respond: 132 × 0.05 = 6.6, so about 7. That makes 25 reviews a month, or 300 a year.

The two response rates are assumptions for the arithmetic, and they are not benchmarks. Yours may be half or double. Measure them for the first two months.

Messages: 150 + 132 = 282 a month. At a made-up price of $0.03 per text, that is 282 × $0.03 = $8.46, plus the subscription for the automation tool.

Replies: 25 reviews at 6 minutes each by hand is 150 minutes. With drafts and approval at 2 minutes each it is 50 minutes. The 100 minutes saved are pleasant and small. The real change is 21 more reviews a month, and replies that actually get written.

If 1 review in 12 is critical, that is about 2 a month. Decide in advance who answers them.

## What this approach cannot do

It cannot raise your rating. It raises the number of reviews, so the rating moves towards what the typical customer thinks. If the service is weak, more reviews will show it sooner.

![Engraving of an oval hand mirror in an ornate frame lying on a table](./4.webp)

It cannot guarantee that every review stays published. Google checks reviews with its own systems, and you do not control the result.

It promises nothing about your position in search results. Google says reviews help a business stand out, and I would not claim more than that.

It covers Google only. Other review sites have their own rules about asking, so read them before you copy the same flow there. Google's rules change too, so re-read the policy page once or twice a year.

## A decision rule

- Under 20 completed jobs a month: ask by hand, with a personal message and the link. Automation saves little at this volume.
- 20 jobs or more, and a system that records "job complete" together with a contact: automate the request with one trigger, one message and one reminder.
- 10 reviews a month or more: add AI drafts with approval. Below that, write the replies yourself.
- If you catch yourself designing a filter for who gets asked, stop. Spend the effort on the service.

## Common questions

### Can I offer a discount or a gift for a Google review?

No. Google's policy bans incentives in exchange for posting a review, and it makes no exception for requests that accept any rating. The same applies to incentives for changing or removing a negative review.

### Is it OK to ask only happy customers for a review?

No. Selectively asking for positive reviews, or steering unhappy customers away from Google, is listed in the policy as rating manipulation. Ask every customer in the same way.

### Can I delete a bad Google review?

Not yourself. You can report a review that breaks Google's content policy, and Google removes it if it agrees. A review that is merely unfair in your eyes stays, and the right tool for it is a calm public reply.

### How do I get a link for Google reviews?

Your Google Business Profile provides a review link and a QR code that lead straight to the review form. Put the link in your messages and the QR code on cards or invoices.

Start with one trigger and one message, and add the reminder and the drafts later. If you would like this built into the tools you already use, the options are on the [services page](/services).
