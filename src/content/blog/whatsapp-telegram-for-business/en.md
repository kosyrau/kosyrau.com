---
title: "WhatsApp and Telegram for business: what to automate and what it costs"
description: "How WhatsApp's 24-hour window and per-message prices work, what a Telegram bot can and cannot do, and which messenger tasks to automate first."
date: 2026-12-12
tags: [Automation, Marketing]
keywords: ["WhatsApp Business API", "WhatsApp automation for small business", "Telegram bot for business", "WhatsApp chatbot cost", "WhatsApp Business app or API", "WhatsApp 24-hour window"]
cover: ./cover.webp
coverAlt: "Engraving of a post office counter where a clerk sorts envelopes into a wall of pigeonholes while a messenger boy waits"
---

In many small companies the busiest sales channel is a phone in somebody's pocket. Customers write in WhatsApp or Telegram, someone answers between other jobs, and the conversation never reaches the CRM. Nobody else can see it, nobody can measure it, and when that person goes on holiday, it stops.

Messenger automation is usually sold as "a chatbot". The bot is the smallest part. The useful part is that every conversation lands in one place, gets a first answer on time and leaves a record. This article covers the rules the two big messengers set, what they cost and the order I would automate things in.

## Where your customers already write

WhatsApp passed 3 billion monthly users in 2025, by [Mark Zuckerberg's count on Meta's earnings call](https://nairametrics.com/2025/05/01/whatsapp-crosses-3-billion-monthly-users-as-meta-doubles-down-on-ai-strategy). Telegram reported [more than 1 billion active users](https://techcrunch.com/2025/03/19/telegram-founder-pavel-durov-says-app-now-has-1b-users-calls-whatsapp-a-cheap-watered-down-imitation/) the same year. Which of the two your customers prefer depends mostly on the country, so trust your own numbers more than a global chart.

Before you build anything, count last month's enquiries by channel: the form, email, phone, WhatsApp, Telegram, Instagram. It takes an hour with the phone in one hand and a spreadsheet in the other. If messengers bring less than a tenth of your enquiries, start with the channel that brings the most.

Post offices in the 1800s solved the same problem with a wall of pigeonholes. Every letter went into one wall, sorted by where it was going, so any clerk could pick up the next one. A shared inbox for messengers is that wall.

![Engraving of a carrier pigeon on a wooden perch with a message capsule on its leg](./1.webp)

## WhatsApp: the app and the platform

WhatsApp has two products for business, and the difference decides what you can automate.

The **WhatsApp Business app** is the free app on a phone. It can send a greeting, an away message and saved quick replies, and it can label chats. It suits a business where one or two people answer from their phones. It has no API, so no other system can read or answer its chats.

The **WhatsApp Business Platform**, often called the API, is the version for systems. You connect a number through Meta's Cloud API or through a provider, and then your CRM, your helpdesk or your own code sends and receives the messages. Several people can work the same number, and a bot can take the first reply.

If you want any of the automation in this article, you need the platform.

## The rules that shape a WhatsApp bot

Three rules from Meta decide what the system may do and what it pays.

**The 24-hour window.** When a customer writes to you, a customer service window opens and stays open for 24 hours after their last message. Inside it you can reply with any text. Outside it you can only send an approved template. Since 1 October 2026 these replies are no longer free without limit: each business number gets 1,000 free service messages a month, and every reply after that is charged at a rate that depends on the recipient's country. The details are on Meta's [pricing page](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing).

![Engraving of an hourglass with the sand running](./2.webp)

**Templates and prices.** A template is a message written in advance and approved by Meta, with blanks for names and dates. Templates come in three categories: marketing, utility (confirmations, reminders, order updates) and authentication (one-time codes). Since 1 July 2025 Meta charges per template message, and the rate depends on the category and on the country of the recipient's number. Since 1 October 2026 this also applies to utility templates sent inside an open customer service window, which used to be free.

There is one more free door. When a customer starts the chat from a Click to WhatsApp ad, Meta opens a free entry point window. While it is open, Meta charges for none of your messages, templates included, and it can stay open for up to 7 days.

**Opt-in and limits.** Before you message someone first, you need their number and their [permission to receive messages](https://developers.facebook.com/documentation/business-messaging/whatsapp/getting-opt-in) from your business, with your business name stated. A new business can send templates to 250 people outside customer service windows in a moving 24 hours. The [limit](https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits) rises with business verification and a record of high-quality messages, and Meta rate-limits a business whose quality stays low.

![Engraving of an envelope closed with a wax seal](./3.webp)

One more rule arrived in 2026. Since 15 January, Meta's terms bar general-purpose AI assistants, the ChatGPT kind, from the platform. A bot that answers questions about your own business, books visits and hands over to a person is a different case: [the rule does not apply](https://techcrunch.com/2026/03/05/meta-will-allow-rival-ai-chatbots-on-whatsapp-in-europe-but-for-a-fee/) to businesses that use AI to serve their own customers.

## Telegram: free bots that cannot write first

Telegram does not charge for ordinary bot messages: [bots message their users at no cost](https://core.telegram.org/bots/faq). The catch is the opposite of WhatsApp's. A bot [cannot start a conversation](https://core.telegram.org/bots). The person has to open it first, from a t.me link or a button on your site, or add it to a group.

There are speed limits too: about one message a second in a single chat, 20 messages a minute in a group and about 30 messages a second across all chats. Faster broadcasts, up to 1,000 a second, are paid in Telegram Stars and need a large bot. For a small business none of these limits matters. What matters is that a customer who has never opened your bot cannot be reached through it.

That makes Telegram good for three jobs: a bot that customers start from your website to ask questions or book; notifications they asked for, such as order status; and alerts for your own team.

![Engraving of a brass telegraph key on a wooden base](./4.webp)

## The two side by side

| | WhatsApp Business Platform | Telegram bot |
| --- | --- | --- |
| Who writes first | You can, with opt-in and an approved template | Only the customer |
| Free messages | 1,000 replies a month per number, and everything inside a free entry point window opened by an ad | All ordinary messages |
| Paid messages | Every template, and replies beyond the free 1,000 a month, priced by category and country | Only broadcasts above about 30 a second |
| Approval | Meta approves every template | None for messages |
| AI | Your own business assistant: yes. General-purpose assistants: barred since 15 January 2026 | Your own assistant, within Telegram's terms |
| Setup | A number connected through the Cloud API or a provider, business verification for higher limits | A token from @BotFather in a few minutes |
| Best for | Customers who already use WhatsApp, reminders, order updates | Customers who use Telegram, opt-in notifications, team alerts |

## What to automate, in order

1. **One inbox.** Every chat from WhatsApp, Telegram and the site form lands in the CRM as a lead with its source. This step alone ends "the customer wrote to my colleague's phone". The whole route is in [the path of a lead](/blog/lead-path-click-to-crm).
2. **The first reply.** Within a minute, day or night: thanks, the opening hours, the one question that moves the deal forward (address, date, a photo of the item) and when a person will answer. Why the minute matters is in [speed to lead](/blog/speed-to-lead).
3. **Answers from your own knowledge.** Prices, areas served, what is included. An assistant answers from your documents and hands over anything outside them. The launch rules in [an AI assistant on your website](/blog/ai-assistant-on-website) carry over to messengers.
4. **Booking and reminders.** A confirmation right after booking can go out as an ordinary reply while the chat is open, so it uses one of the 1,000 free service messages. A reminder the day before is usually outside the window, so it is a paid utility template. When to send it and what to write is in [how to reduce no-shows](/blog/reduce-no-shows).
5. **Status updates.** "Your order has shipped", "the technician is 30 minutes away".
6. **Follow-ups and reviews.** A follow-up on a quote that was not accepted, and a review request after the job. On WhatsApp these are often marketing templates, the most expensive category and the quickest way to get blocked. Send few. More on reviews in [more Google reviews without breaking the rules](/blog/more-google-reviews).

What stays with people: price negotiation, complaints, anything about refunds, health or law, and every conversation where the customer asks for a human.

## An example with made-up numbers

A cleaning company receives 300 enquiries a month in WhatsApp. An administrator answers each one, asks for the address and the size of the flat, sends a quote and copies the details into the CRM: 8 minutes per enquiry. 120 of them book, and each booking gets a reminder the day before.

The time: 300 × 8 = 2,400 minutes, or 40 hours a month. A system takes over the first reply, the questions and the copying. The administrator still checks quotes and handles unusual cases, about 3 minutes per enquiry. Saved: 300 × 5 = 1,500 minutes, or 25 hours a month. At $25 an hour that is $625 a month.

The messages: say the system sends 6 messages per enquiry inside the window, the booking confirmation included. That is 300 × 6 = 1,800 service messages. The first 1,000 a month are free, and the other 800 are charged. The 120 reminders go out a day later, outside the window, as utility templates. The follow-ups on the 180 quotes that were not booked go out as marketing templates. Rates differ by country, so this example uses round placeholders: $0.02 per service message or utility template and $0.06 per marketing template. 800 × $0.02 + 120 × $0.02 + 180 × $0.06 = $16.00 + $2.40 + $10.80 = $29.20 a month.

Add $50 a month for the AI model and hosting. The net saving is $625 − $29.20 − $50 = $545.80 a month. If the build costs $4,500, the payback is 4,500 ÷ 545.80 = 8.2 months.

The messaging bill is the smallest line in this sum. The biggest number is missing from it: how many of the 300 enquiries are lost today because the answer arrives after the customer has already booked someone else.

## What a messenger bot will not fix

- **A slow person after the hand-over.** If the bot answers in a minute and the manager in two days, the customer still waits two days. Measure the time to the human answer as well.
- **A number people block.** Too many marketing messages lower your quality rating, and Meta slows the number down.
- **Customers who prefer to call.** Some never write. Keep the phone and route calls into the same CRM.
- **Data.** Messages carry names, addresses and sometimes health or payment details. Decide what the system stores, where and for how long. How I handle this in projects is on the [data page](/data).

## A rule for starting

Automate a messenger when all four are true:

- it brings at least a fifth of your enquiries, or 100 a month;
- the first answer takes more than 15 minutes in working hours today, or nobody answers at night;
- the same five questions make up most of the conversations;
- one person can spend an hour a week reviewing the bot's answers during the first month.

Wait when messages are rare, when they are mostly complaints, or when every conversation needs a specialist from the first line.

## Common questions

### Is the WhatsApp Business API free?

Partly. Since 1 October 2026 each business number gets 1,000 free service messages a month, the replies inside the 24-hour customer service window, and every reply after that is charged. Templates are charged per message, by category and by the country of the recipient's number, inside the window too. Messages inside a free entry point window opened by a Click to WhatsApp ad are free. Providers that connect you to the platform often add a monthly fee of their own.

### Can a Telegram bot message a customer first?

No. A bot can only write to a person who has opened it or added it to a group. Put a link to the bot on your website, in your emails and on the receipt, so customers start it themselves.

### Can I use ChatGPT for my business on WhatsApp?

You can use an AI model inside your own assistant that answers questions about your business, books visits and hands over to a person. Since 15 January 2026 Meta's terms bar general-purpose AI assistants, the kind people ask about anything, from the WhatsApp Business Platform.

### WhatsApp or Telegram: which should a small business automate first?

The one your customers already use, so count last month's enquiries by channel. If you need to remind people who have not written recently, WhatsApp can do it with opt-in and templates. Telegram can only reach people who have opened your bot.

## The next step

The [payback calculator](/lab#roi) in the Lab has a mode that counts leads instead of hours, so you can see what a faster answer is worth at your numbers. If messengers are one leak among several, the [Hours-Back Audit](/audit) ranks them all by return.
