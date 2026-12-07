---
title: "The path of a lead: from the ad click to the deal in the CRM"
description: "Follow a lead from ad click to closed deal: UTM labels, click IDs, hidden form fields, the CRM record and the weekly report that shows which ad paid."
date: 2026-04-11
tags: [Marketing, Operations]
keywords: ["lead tracking", "track leads from ad click to sale", "UTM parameters in CRM", "offline conversion tracking", "lead source attribution", "which ad brought the customer"]
cover: ./cover.webp
coverAlt: "Engraving of a flight of canal locks with a narrowboat and a keeper at the gate"
---

Many companies know what they spend on ads and what they sell, and cannot connect the two. The ad platform counts form fills, the CRM counts deals, and nobody can say which ad produced which sale. This article walks the whole path of one lead and shows how to keep its source attached at every step.

## The chain in one picture

Think of a lead as a suitcase on a long journey. At the first station someone ties a tag to the handle that says where it came from. The suitcase then changes hands 4 or 5 times.

If the tag survives every hand-off, you can read it at the destination. If one porter drops it, the suitcase still arrives, but nobody knows where from.

The journey has six stops:

1. The click on the ad.
2. The landing page on your website.
3. The form, the call or the chat.
4. The record in the CRM.
5. The sale, days or weeks later.
6. The report, and the message back to the ad platform.

The tag has two parts: the UTM parameters and the click ID. The rest of the article follows them from stop to stop.

I run Google Ads and Meta Ads for client companies, [EdStone Inc.](/work/edstone-inc) among them, and this chain is the first thing I check in an account.

## The label on the link: UTM parameters

UTM parameters are short labels added to the end of a link. You write them yourself when you create the ad, and analytics tools read them when the visitor lands.

Google's [Analytics documentation](https://support.google.com/analytics/answer/10917952) lists them. These five do most of the work:

| Parameter | What it says | Example |
|---|---|---|
| utm_source | Where the visitor came from | google, facebook, newsletter |
| utm_medium | The kind of channel | cpc, paid_social, email |
| utm_campaign | Which campaign | spring_offer |
| utm_term | The paid keyword | kitchen_countertops |
| utm_content | Which ad or link | video_a, banner_b |

Two habits save a lot of cleaning later. Write everything in lowercase, because the values are case sensitive, and "Facebook" and "facebook" become two different sources. And keep one shared list of allowed values, so that 3 people do not invent 3 names for the same channel.

UTM parameters describe the campaign. They do not identify the individual click. That is the job of the second part of the tag.

## The click ID

When someone clicks an ad, the ad platform adds its own parameter to the link: a long code that identifies that one click. Google's is called [GCLID](https://support.google.com/google-ads/answer/9744275), and a setting called auto-tagging switches it on. Meta's is called fbclid.

You cannot read anything from the code yourself. Its value is that the platform can. Behind each click ID it knows the campaign, the ad, the keyword and the audience. If you hand the code back later with the words "this click became a $1,500 sale", the platform can connect the sale to everything it knows about the click.

![Engraving of a blank luggage tag tied with string to the handle of a leather trunk](./1.webp)

So the two parts do different jobs. UTM parameters are for your reports, in words you chose. The click ID is for the conversation with the ad platform, in a code it chose.

## Hidden form fields

Now the tag has to get from the address bar into the form. This is the hand-off where most chains break.

The visitor lands on a page whose address carries the UTM parameters and the click ID. They read, click through to another page, maybe leave and return the next day. By the time they fill in the form, the address is clean.

The fix has two small parts:

1. **A script on every page** reads the parameters on arrival and saves them in the visitor's browser, in a first-party cookie. That is a small note your own site keeps in that browser.
2. **Hidden fields in the form.** The form has extra fields the visitor never sees: source, medium, campaign, term, content, click ID and landing page. On submit, the script fills them from the saved values, and they travel with the name and the email.

Save the first source and the latest source separately. A visitor who first came from a Google ad and returned a week later from a newsletter has two true answers, and you will want both.

Most form tools and site builders support hidden fields. Test with a real click on a real ad before you trust the setup, and repeat the test after every change to the form.

## The CRM record

The form now creates a lead or a deal in the CRM, and the hidden fields need somewhere to land.

Create dedicated fields on the deal: source, medium, campaign, click ID, landing page and date of first visit. Map each hidden field to its CRM field. Then protect them: nobody edits them by hand, and no later form submission overwrites the first-source fields.

The CRM adds what only it knows: the stage the deal is in, the date of each stage change, the value, and the reason if the deal is lost. From here on, every deal carries both where it came from and what became of it.

![Engraving of a wooden card index drawer pulled open, filled with blank cards](./2.webp)

Leads that arrive some other way need the same fields. On this site, leads reach the built-in CRM from the form and from PayPal payments. Whatever your entrances are, give each one a source value, even if it is only "phone" or "referral", so that the report has no blank rows.

Speed belongs here too. A lead with a perfect tag is worth little if nobody calls for two days, which is the subject of [Speed to lead: answering a new enquiry within five minutes](/blog/speed-to-lead).

## The road back to the ad platform

Ad platforms optimise for what you report to them. If the only thing you report is "form submitted", they find you more people who submit forms. If you report which leads became customers, they can look for more people like the customers.

Reporting sales back is called offline conversion import. When a deal reaches a stage you choose, such as "qualified" or "won", your system sends the platform the click ID, the date and the value.

Google's current version is [enhanced conversions for leads](https://support.google.com/google-ads/answer/15713840). Your site sends a hashed copy of the lead's email at the moment of the form. Hashed means scrambled one way, so that it can be matched but not read. When the lead converts, you upload the same hashed email, and Google recommends including the GCLID where you have it.

![Engraving of a carrier pigeon with a message tube on its leg, perched on a ledge](./3.webp)

Meta's equivalent is the Conversions API, which accepts events from your server. Its documentation describes [how the click ID is kept](https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/fbp-and-fbc) in a cookie named _fbc and recommends sending that value with your events.

The sending can be automated with a workflow tool. The CRM announces a stage change, and the workflow formats the event and delivers it. I compare the usual tools in [n8n, Make or Zapier: how I choose for each job](/blog/n8n-vs-make-vs-zapier).

## The weekly report

With the fields in place, the report is a table you could build in a spreadsheet: one row per campaign, with spend from the ad platform and everything else from the CRM.

The columns are campaign, spend, leads, qualified leads, won deals, revenue, cost per lead and cost per won deal.

Read it once a week, on the same day. Look at cost per won deal first and cost per lead last.

## An example with made-up numbers

A company runs 2 campaigns for a month and spends $1,200 on each. Its average deal is worth $1,500.

| | Campaign A | Campaign B |
|---|---|---|
| Spend | $1,200 | $1,200 |
| Leads | 60 | 20 |
| Cost per lead | $20 | $60 |
| Won deals | 3 | 6 |
| Revenue | $4,500 | $9,000 |
| Cost per won deal | $400 | $200 |
| Revenue per $1 of ads | $3.75 | $7.50 |

The ad platform sees only the first three rows. On that view, campaign A is 3 times cheaper per lead, and the sensible move is to shift budget from B to A.

The CRM sees the rest. Campaign B closes 6 of its 20 leads, or 30%. Campaign A closes 3 of 60, or 5%. Each dollar in B returns twice what a dollar in A returns.

Without the tag on each deal, this company would have moved its money to the campaign that sells half as well.

## What breaks the chain

**Phone calls.** A visitor who calls instead of filling in the form leaves no hidden fields. Call tracking, which shows a different phone number to visitors from each source, closes most of the gap. The cheap backup is to ask every caller how they found you and write the answer in the source field.

**Several devices.** Someone clicks the ad on a phone at lunch and fills in the form on a laptop in the evening. The laptop never saw the click ID. Matching by hashed email recovers some of these. The rest show up as direct visits.

![Engraving of a heavy iron chain with one broken link lying on a stone floor](./4.webp)

**Short-lived cookies.** Browsers limit how long a site's script can remember things. Safari's tracking prevention has [capped script-written cookies at seven days](https://webkit.org/blog/8613/intelligent-tracking-prevention-2-1/) since 2019, and shortens that further for some ad links. A lead who returns after 2 weeks may arrive with no tag.

**Consent.** In the EU, the UK and a number of other places, storing identifiers for advertising needs the visitor's consent. When a visitor declines, the click ID is not saved, and that lead will have no ad source. Google's [consent mode](https://support.google.com/google-ads/answer/10000067) passes the visitor's choice to its tags. The rules differ by country and change, so check the current ones or ask a privacy professional before you set this up.

**People.** A salesperson creates a deal by hand and leaves the source empty, or merges two records and keeps the wrong one. Make the source field required.

**Redirects and embedded forms.** A redirect that drops everything after the question mark in the address loses the tag silently. So does a form embedded from another service that cannot see your page's cookies.

Expect the chain to hold for most leads, not all. A report in which 8 deals out of 10 have a known source is far more useful than a perfect report that never gets built.

## The decision rule

Build the full chain if you spend on ads, your sales close days or weeks after the first contact, and a person does the selling. That is where the ad platform is most blind and where the report changes decisions.

Skip most of it if you sell through an online checkout. The shop platform and the ad platform already exchange purchase data, and your effort is better spent checking that connection.

If you get fewer than about 20 leads a month, start smaller: UTM parameters, hidden fields and a source field in the CRM. The weekly report will be too thin to steer by, but after a few months you will have evidence where you now have guesses.

## Common questions

### What is the difference between UTM parameters and a GCLID?

UTM parameters are labels you write yourself to describe the source, channel and campaign in words. A GCLID is a code Google Ads adds automatically to identify one specific click. Use UTM parameters for your own reports and the GCLID to send sales back to Google Ads.

### How do I see which ad a lead came from?

Capture the UTM parameters and the click ID when the visitor lands, save them in the browser, and pass them through hidden form fields into dedicated fields on the CRM deal. From then on the campaign's name sits on the deal next to its value and stage.

### Do UTM parameters stay when a visitor moves to another page?

No. They are part of the first page's address and disappear on the next click. That is why a script has to save them on arrival and add them to the form later.

### Can I store click IDs in my CRM under GDPR?

It depends on consent and on how you use the data, and the answer differs between countries. A cautious setup treats a click ID as personal data and collects it only when the visitor has agreed to marketing cookies. This is not legal advice, so have a privacy professional confirm your setup.

## The next step

If you would rather have this chain built than build it, joining the website, ads, analytics and CRM is the scope of the Growth System on the [services page](/services).
