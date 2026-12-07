---
title: "Self-hosting with Coolify: production apps on one rented server"
description: "What Coolify does, how to set up one rented server with deploys on push, volumes and backups, and when a managed platform is the better buy."
date: 2026-11-06
tags: [Build, Tools]
keywords: ["Coolify", "self-hosting with Coolify", "Coolify vs Vercel", "self-hosted PaaS", "deploy a Docker app on a VPS", "Heroku alternative"]
cover: ./cover.webp
coverAlt: "Engraving of a watermill beside a river with a figure at the sluice gate"
---

Every app you launch needs somewhere to run. The usual choice is between a managed platform that bills for each app and a bare server that expects you to be a system administrator. Coolify sits between the two, and this article explains what it does, how I would set up one rented server for production, what it costs and when you should not do it.

## What Coolify is

[Coolify](https://coolify.io/docs/get-started/introduction) describes itself as an open source, self-hostable platform for deploying and managing applications, databases and services. In plain words, it is a control panel that you install on a server you rent, and it does the routine work a hosting company would otherwise do for you.

A server here means a computer in a data centre that you rent by the month. On its own it is an empty machine with a command line. Coolify gives it a dashboard in the browser, where you connect a code repository, press deploy and get a working website with HTTPS, the padlock in the address bar.

The mental model I use is a rented building. A managed platform is a serviced office: everything is done for you and the price is per desk. A bare server is an empty unit with a set of keys. Coolify is a caretaker you install in the empty unit, one who knows how to let tenants in, change the locks and keep the lights on.

Two details matter to an owner. Coolify is free when you host it yourself, so you pay only for the server. And your apps do not depend on it to stay up: according to its documentation, what you deployed keeps running even if the Coolify dashboard goes down.

## What it replaces

Coolify's own site presents it as an alternative to Vercel, Heroku, Netlify and Railway. Those are managed platforms: you hand them your code, they run it, and you never see a server.

Managed platforms are good products. They are quick to start with and they carry the night shifts. The trade is a bill that grows with every app, every database and every extra seat.

Coolify replaces the platform layer and leaves the server with you. It takes over these jobs:

- building your app from the code in the repository;
- putting a new version live without anyone logging in to the server;
- issuing and renewing HTTPS certificates;
- routing each domain to the right app;
- storing settings and secrets such as API keys;
- showing logs and the history of deployments;
- running databases and scheduling their backups.

It does not replace the person who decides what to do when the disk is full. That part stays with you, and I come back to it below.

![Engraving of a ring of iron keys hanging on a hook beside a padlock](./1.webp)

This site is deployed this way. The code lives on GitHub, Coolify builds it from a Dockerfile, Cloudflare stands in front, and every push to the main branch puts a new version live.

## The setup, piece by piece

A production setup on one server has seven parts. None of them is exotic, and each one answers a plain question.

1. **A server.** Rent a Linux server from any provider. The [installation guide](https://coolify.io/docs/get-started/installation) lists the minimum as 2 CPU cores, 2 GB of memory and 10 GB of free disk, and it warns you to watch resources when apps are built on the same machine. I would take more than the minimum, because the builds and the running apps share it.
2. **Coolify itself.** The install is one script that you run on the server. When it finishes you open the dashboard in a browser and create the admin account. Do that at once: the guide warns that whoever reaches the registration page first becomes the admin.
3. **A domain.** Point your domain at the server with a DNS record. DNS is the internet's address book: it tells browsers which machine answers for your name.
4. **Cloudflare in front.** With a proxied record, [Cloudflare sits between your visitors and your server](https://developers.cloudflare.com/dns/proxy-status/) and answers with its own addresses in place of yours. Static files can be cached close to the visitor, and a flood of junk traffic meets Cloudflare first. Choose the setting that also encrypts and verifies the leg between Cloudflare and your server.
5. **A Docker build.** A container is a sealed box that holds your app and everything it needs to run. A Dockerfile is the recipe for that box, kept in the repository next to the code. Coolify can deploy from a Git repository, a Dockerfile, a Docker Compose file or a prebuilt image. A Dockerfile is my default, because the same recipe produces the same box on a laptop and on the server.
6. **Deploy on push.** Connect the repository through Coolify's GitHub integration and switch on automatic deployment. From then on, pushing a change to the main branch starts a build and replaces the running version. Nobody logs in to the server to release.
7. **Volumes and backups.** This is the part people skip, so it gets its own section.

The first six steps are routine work for a developer. The seventh is where a production setup differs from a demo.

![Engraving of a stone gatehouse with a raised portcullis and a hanging lantern](./2.webp)

One habit helps from the first day: keep a written record of the server, the domains, the apps, the secrets and the backups. If an app starts as [an MVP in six to twelve weeks](/blog/mvp-in-twelve-weeks), that page of notes belongs in the scope.

## Volumes and backups

Here is the trap. Each deployment throws the old container away and starts a fresh one. Coolify's [page on persistent storage](https://coolify.io/docs/knowledge-base/persistent-storage) says it directly: data written only to the container's own filesystem disappears when that container is removed.

So anything your app must remember has to live outside the box. A volume is a folder on the server that is attached to the container and survives when the container is replaced. Uploaded files go there, and so does a file-based database.

This site's CRM keeps its data in SQLite, which is a database stored as a single file. A file like that belongs on a volume. Without one, the first deploy after the first lead would wipe the pipeline.

A volume protects you from a redeploy. It does not protect you from a dead disk, a deleted server or your own mistake. The same documentation page has a heading that says persistent storage is not a backup, and it advises keeping at least one backup outside the deployment server and testing how you will restore it.

My checklist for the data side:

- every folder the app writes to is on a volume, and there is a list of them;
- each database has a scheduled backup, at least daily;
- a copy of each backup leaves the server for storage at a different provider;
- the hosting provider's own server snapshots are switched on as a second net;
- once a quarter someone restores a backup to a scratch machine and opens the app.

The last line is the one that counts. A backup you have never restored is a hope.

## The costs against a managed platform

The licence costs nothing. On the [pricing page](https://coolify.io/pricing), self-hosted Coolify is listed as free forever at the time of writing. There is also a paid Coolify Cloud, where the Coolify team hosts the dashboard and you still bring your own servers: $5 a month for up to 2 connected servers and $3 a month for each additional one, at the time of writing.

Managed platforms price differently. As one reference point, [Vercel lists its Pro plan](https://vercel.com/pricing) at $20 a month per developer seat at the time of writing, with usage on top. Other platforms bill per app, per database or per unit of computing. Check the current price lists, because they change often.

![Engraving of a wooden abacus with a leather coin purse lying beside it](./3.webp)

A fair comparison has a line that price pages leave out, and that line is your time. I treat it the same way as in [the real cost of AI automation](/blog/ai-automation-costs): building is one bill, running is another, and maintenance is the third.

| Cost line | Managed platform | One server with Coolify |
| --- | --- | --- |
| Platform fee | Per app, per seat or per usage | $0 when self-hosted |
| Server | Included | Flat monthly rent |
| Backups | Often included or an add-on | Storage you pay for and set up |
| Updates and security patches | The platform's job | Your job |
| A failure at night | The platform's job | Your job, or nobody's |
| Cost of a tenth app | Roughly ten times the first | Close to zero until the server is full |

## An example with made-up numbers

Take a managed platform that charges $25 a month per app and $15 a month per database. Take a rented server at $40 a month, backup storage at $5 a month and 2 hours a month of a developer's attention at $60 an hour.

The self-hosted side is flat: $40 + $5 + 2 × $60 = $165 a month.

A company with 2 apps and 1 database pays the platform 2 × $25 + $15 = $65 a month. Self-hosting would cost $100 a month more, so on money alone it loses.

A company with 8 apps and 4 databases pays the platform 8 × $25 + 4 × $15 = $260 a month. Self-hosting saves $260 − $165 = $95 a month, which is $1,140 a year, and the gap widens with each new app.

Without the 2 hours of attention, the server looks like $45 a month and wins both cases. Many comparisons are made that way, which is why they mislead. Somebody spends those hours, even when nobody invoices them.

## What self-hosting leaves with you

One server is one point of failure. If the machine goes down, everything on it goes down together. A managed platform usually runs your app on more than one machine, and one rented server cannot.

Updates are yours. The operating system, Docker and Coolify itself all need patching, and an unpatched server on the public internet does not stay unnoticed for long. The dashboard is also a single door to every app you run, so it needs a strong password and as little exposure as possible.

A miller in the 1800s owned the water wheel, and so he owned every repair of the water wheel. Self-hosting is the same bargain. You stop paying rent for the machinery and start being the one who gets called when it stops.

![Engraving of an oil can and a spanner resting against an iron cog wheel](./4.webp)

Coolify also does not settle legal questions for you. If you hold data that falls under special rules, such as health records or payment card numbers, where and how it is hosted matters. Check the current rules or ask a professional before you move it to a server you manage yourself.

## A rule for choosing

Self-host with Coolify when all four of these are true:

- you run 5 or more apps, or you expect to within a year;
- someone can give the server 1 to 2 hours a month and can be reached when it breaks;
- an hour of downtime is an annoyance and not a loss you can count in thousands of dollars;
- the data is not under special hosting rules.

Stay on a managed platform when you have one or two apps, when nobody technical is within reach, or when every minute of downtime has a price. The platform fee is then the cheapest insurance you can buy. It is the same reasoning I use for [build or buy decisions about software](/blog/build-or-buy-software): own the thing only when owning it gives you something the rent does not.

## Common questions

### Is Coolify really free?

The self-hosted version is free and open source. You pay for the server, for backup storage and for the time someone spends looking after it. The hosted dashboard, Coolify Cloud, is a paid option.

### How big a server does Coolify need?

The official minimum is 2 CPU cores, 2 GB of memory and 10 GB of free disk. The apps and their builds need room too, so start one size above the minimum and watch the memory graph for the first month.

### What happens to my apps if Coolify stops working?

According to Coolify's documentation, deployed apps keep running if the dashboard goes down. You lose the convenient way to deploy and manage them until it is back, while the containers, the volumes and the data stay on your server.

### Is self-hosting safe for a small business?

It is as safe as the person who maintains it is careful. With updates, a firewall, Cloudflare in front and tested backups, one server is a reasonable home for a company website and internal tools. Without those four, a managed platform is the safer choice.

If you would like this set up once and handed over with the keys and the written record, the fixed-price options are on the [services page](/services).
