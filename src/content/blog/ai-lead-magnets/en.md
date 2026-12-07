---
title: "AI lead magnets: showing customers the result before they buy"
description: "Plan an AI visualiser that shows visitors your product on their own photo: how it is built, what it costs per visitor and where it fits."
date: 2026-09-05
tags: [Marketing, AI]
keywords: ["AI lead magnet", "AI visualiser for home improvement", "lead generation with AI", "AI kitchen visualiser", "interactive lead magnet"]
cover: ./cover.webp
coverAlt: "Engraving of a magic lantern projecting a furnished room onto a showroom wall"
---

Some products are hard to buy because they are hard to picture: a stone countertop, a wall colour, a new floor. A tool that shows the product on the visitor's own photo removes that doubt, and the visitor leaves contact details to keep the result. This article explains how such a tool is built, what it costs per visitor, how to stop abuse and where the idea fits.

## Why a personal picture works

A lead magnet is something useful that a visitor gets in exchange for contact details. The classic one is a PDF guide. Its weakness is that it says the same thing to everybody.

A visualiser gives what a guide cannot: an answer about the visitor's own room. They upload a photo and see that kitchen with that stone. The question changes from "do I like this material" to "do I like it in my home", and the second question is the one that was holding up the purchase.

It is the fitting room for products that cannot be tried on.

It also changes the lead. A form that says "contact me" tells the salesperson nothing. A lead from a visualiser arrives with the photo, the materials the visitor tried and the ones they saved, so the first call can start from there.

## How the tool is built

I built one of these for a countertop company: [EdStone Design Studio](/work/edstone-design-studio). A visitor uploads a photo of their kitchen and sees it with materials from the company's catalogue.

The scope of that project is a good map of the parts. Here is what each one has to do in any tool of this kind:

1. **Photo upload.** It works from a phone, takes a picture straight from the camera, and checks the file type and size.
2. **AI design generation.** An image model redraws the chosen surface in the chosen material and leaves the rest of the photo alone.
3. **Comparison of options.** Two or more results sit side by side, or before and after.
4. **Saved results.** The visitor can come back to them, which is a fair reason to ask for an email address.
5. **PDF export.** One page with the picture and the names of the materials, to show a partner or bring to the showroom.
6. **Lead forms.** Name, contact and the saved designs travel together.
7. **Email integration and deployment.** The lead reaches the sales inbox, the visitor gets the designs by email, and the tool runs on the company's own site.

Only the second part is AI. The other six are ordinary web development, and they decide whether the tool produces leads or only pictures.

![Engraving of a wooden bellows camera on a tripod with a dark cloth over its back](./1.webp)

The parts do not have to arrive together. Upload, generation and the lead form make a working first version. Comparison, saved results and the PDF can follow once real visitors have used it, and their behaviour will tell you which of the three they miss most.

## The catalogue as the hard part

A general image model knows what white marble looks like. It does not know what your slab looks like, and the visitor must see the thing you sell. So each generation is given the real product picture as a reference: the catalogue image of that stone, that paint colour, that plank.

This means the catalogue has to exist as data: one clean, evenly lit image per product, with its name, its code and whether it is in stock. If the catalogue lives in a printed brochure, preparing it is the first job, before any AI.

Then comes honesty. The result is an illustration, not a specification. A model can move a cabinet handle, smooth a wall or change the light. Three habits keep the picture fair:

- Use a model that edits only the marked surface instead of redrawing the whole photo.
- Show the product name under every picture.
- Say next to the result that real colour and veining will differ, and that a sample or a showroom visit comes before an order.

To pick the model, run 3 or 4 candidates on 20 real photos of the kind customers take, dim kitchens included, and compare two things: how true the material is and how well the rest of the room survives. The method is in my article on [choosing an AI model for a business task](/blog/choosing-an-ai-model).

## The place for the lead form

The form can sit in three places, and each gives a different trade.

| Where the form sits | What the visitor gets first | Effect |
|---|---|---|
| Before the upload | Nothing | Fewest users, no wasted cost, weakest experience |
| After the first result | One picture, free | More users, a known cost per try |
| Only at save, compare and PDF | Several pictures | Most users, highest cost, leads who are furthest along |

My preference is the middle row. Show one result without asking for anything, then ask for contact details to save, compare or export. By then the visitor has seen that it works and has a reason to go on. A form before the upload turns the tool into a form with a promise attached.

![Engraving of a silver card tray holding a few blank visiting cards and a pencil](./2.webp)

What happens after the form matters as much. The lead should reach a person quickly, for the reasons in [speed to lead](/blog/speed-to-lead), and it should land in the CRM with its source recorded, as described in [the path of a lead](/blog/lead-path-click-to-crm).

## The cost per visitor

Every generated picture costs money. The tool calls an image model through an API, which is a paid connection to the vendor's servers, and pays for each result.

OpenAI, Google, Black Forest Labs and others sell such models. Depending on the vendor the price is set per image, per megapixel or per token, as you can see in [Google's price list](https://ai.google.dev/gemini-api/docs/pricing) and [Black Forest Labs' price list](https://bfl.ai/pricing). At the time of writing a picture costs cents, not dollars, and more at higher resolution. Check the current prices before you budget.

Three things multiply that price: the number of pictures each visitor makes, the resolution, and the retries when a result fails. The fixed costs are small beside it: hosting, storing the photos and sending the emails.

## An example with made-up numbers

Take a flooring company. Every number here is invented.

- 2,000 visitors a month reach the page and 500 of them try the tool.
- Each makes 4 pictures on average, so 2,000 pictures.
- At an assumed $0.08 a picture: 2,000 × $0.08 = $160.
- Hosting, storage and email add $40, so $200 a month in total.
- Cost per person who tries the tool: $200 ÷ 500 = $0.40.
- 100 of the 500 leave contact details: $200 ÷ 100 = $2.00 a lead.

Now the return. Suppose the same page with a plain form used to bring 60 enquiries a month, so the tool adds 40. If 1 in 10 becomes a job, that is 4 extra jobs. At a margin of $800 each they bring $3,200 a month, or $3,000 after the running cost.

A build that cost $9,000, which is where my own published price for an AI product build starts, would pay back in 3 months.

Two of these numbers decide everything and cannot be known in advance: how many extra leads the tool brings, and how many of them buy. People who play with a visualiser are not all buyers. Measure both for 2 or 3 months before you believe a payback figure, including this one.

## Abuse and its limits

A public page that spends money on every click will be found by scripts, and by curious people who want free pictures of something else entirely.

![Engraving of a brass turnstile with a coin box at the entrance to a pavilion](./3.webp)

Without limits the example changes fast. A script that sends 100,000 requests at $0.08 costs $8,000. These are the defences, in the order I would add them:

- A cap per visitor, for example 6 pictures a day, with more after they leave an email address.
- A daily spending cap for the whole tool. At $15 a day the worst month is 30 × $15 = $450.
- A spending limit in the vendor's account as well, where the vendor offers one, so that a bug cannot run past your own cap.
- A bot check before the first generation.
- File rules: images only, with a size limit.
- A content check on uploads, so the tool refuses photos that are not rooms.

One more point belongs here. A photo of somebody's home can count as personal data. Say what you keep and for how long, delete what you do not need, and check the privacy rules that apply to you or ask a professional.

## Where the idea fits

The idea fits when four things are true of the product. It is visible. It is chosen by its look. It costs enough to hesitate over. And it ends up in the customer's own space. Countertops, paint, flooring, landscaping and furniture all pass.

They are not equally easy. Paint and flooring are large flat surfaces, which is the easier case. Countertops need the pattern of the stone to stay true. Furniture has a scale problem: a sofa that looks right in the picture may not fit the room, so the page should say so. A garden picture shows a mood, not a planting plan.

![Engraving of a painter's ladder, a brush and two paint pots against a half-painted wall](./4.webp)

The idea does not fit when the result cannot be seen, as in accounting, insurance or logistics, or when the price is too low for anybody to hesitate. I would also keep it away from anything where the picture reads as a promise about a body or a health result, because there a wrong image does harm.

Traffic is the last test. The tool converts visitors and does not bring them, so a page with few visitors gets few leads from it, however good the pictures are.

## What the picture cannot promise

The picture is not a measurement and not a quote. It knows nothing about the size of the room or the price of the job, and somebody still has to visit, measure and price.

Colours differ from screen to screen, and natural materials differ from piece to piece. The page has to say so plainly.

The tool does not follow up either. A lead that nobody calls is only a cost, and a clever picture will not rescue a slow reply.

## A rule for deciding

Build one when all four of these hold:

1. Customers choose by look and hesitate because they cannot picture the result.
2. The catalogue exists as clean images, or you are ready to make it.
3. A few hundred people a month already reach the page where the tool would sit.
4. Somebody will answer each lead within the day.

If one is missing, fix that first. It is cheaper than the tool. And start small: one product category, one surface, one free result.

## Common questions

### What is an AI lead magnet?

It is a tool on your website that gives a visitor a personal result made by AI, such as their own room with your product in it, in exchange for contact details. It replaces the generic PDF guide with something made for one person.

### How much does an AI visualiser cost to run?

The running cost is mostly the image model: cents per picture at the time of writing, multiplied by the pictures each visitor makes. In the made-up example above it came to $0.40 per user and $2.00 per lead. The build is a separate, one-time cost.

### Are the AI pictures accurate enough to sell from?

They are accurate enough to help a person decide what to look at, and not accurate enough to order from. Treat each one as an illustration and put a sample or a showroom visit between the picture and the order.

### Should I ask for an email before or after the first result?

After. One free result shows that the tool works and gives the visitor a reason to leave an address: to save, compare or export.

A visualiser earns its place when it shortens the distance between "I cannot picture it" and a conversation with you. If you are weighing one for your own catalogue, [tell me about it](/contact).
