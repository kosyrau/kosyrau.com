---
title: "Native macOS or Electron: choosing the stack for a Mac app"
description: "Decide between a native Swift app and an Electron shell for a Mac product: system access, memory, look, team skills and distribution compared."
date: 2026-05-28
tags: [Build, Tools]
keywords: ["native macOS vs Electron", "Swift vs Electron", "SwiftUI app development", "Mac app distribution", "Mac App Store vs direct sales", "menu bar app"]
cover: ./cover.webp
coverAlt: "Engraving of a tailor's workshop with one coat on a form and a rail of coats"
---

A Mac app can be built with Apple's own tools or as a web page wrapped in a desktop shell, and the choice is hard to undo once customers have the app. It decides what the app can do on the machine, how it feels, who can build it and how you sell it. This article compares the two routes point by point and ends with a rule for choosing.

## Two routes to a Mac app

A **native** app is written in Swift, Apple's programming language, usually with SwiftUI, Apple's toolkit for building interfaces. It uses the buttons, menus and windows that macOS itself provides.

**Electron** takes the other road. Its documentation describes it as [a framework for building desktop applications using JavaScript, HTML and CSS](https://www.electronjs.org/docs/latest/): the technologies of a website, packed together with the Chromium browser engine and the Node.js runtime. One codebase then runs on Windows, macOS and Linux. Visual Studio Code, Slack and Discord are among the apps listed on Electron's own site, so nobody can call it a toy.

An analogy helps. A native app speaks the local language. An Electron app travels with an interpreter: it can work in any country, but the interpreter comes along everywhere and everything passes through them.

I should declare my side. [Dotwatt](/work/dotwatt), my macOS app that manages battery charging and power use on Apple Silicon Macs, is written in Swift and SwiftUI, and [NewDesk](/work/newdesk), which organises desktops and work contexts, is in development. I built Dotwatt natively, so I come to this comparison with a preference, and I have tried to be fair to the other route.

## System access

Start with what the app must touch. Write down the 5 things it does that a website cannot do: sit in the menu bar, react to a global keyboard shortcut, read hardware state, arrange other apps' windows, run quietly in the background.

A native app reaches Apple's frameworks directly, including new ones in the year they appear. Electron offers ready-made access to the common items, such as menus, notifications and file dialogs. Anything beyond that list needs a native module, a piece of native code attached to the web app, and at that point you need a native developer anyway.

![Engraving of a ring of iron keys hanging on a hook beside a keyhole](./1.webp)

So the rule is simple. If most of your 5 items are system features, the app is native by nature. A tool that manages charging and power lives entirely on that list, and for something that close to the hardware I would not consider another route.

If the 5 items are mostly "works offline" and "has an icon in the Dock", the system is not your product, and the web route is open.

## Memory and battery

Every Electron app carries its own copy of a browser engine. That is the price of looking identical everywhere: the download is larger, and an idle window typically uses more memory than a native one doing the same job.

The reason is structural. The engine runs as several processes, the way a browser does, before your own code has done anything.

I am not giving figures, because they depend on the app. You can measure the apps you already use: open Activity Monitor on your Mac and compare them in the Memory and Energy tabs.

How much this matters depends on how the app lives. A utility that runs all day in the menu bar of a laptop should be nearly invisible to the battery. A battery manager that drained the battery would be a difficult product to sell. A main work tool that stays open on a desk, such as an editor or a team chat, is forgiven much more.

Engineering still counts for more than the framework. A careless native app can waste power, and a carefully built Electron app can be perfectly civil.

## Look and feel

Native controls bring the system's behaviour with them: keyboard navigation, screen reader support, dark mode, text size settings and the standard shortcuts. Nobody has to build these, and nobody has to remember to.

They also follow the system when Apple changes it. When Apple introduced its Liquid Glass design, its guidance said that an app using standard components from SwiftUI, UIKit or AppKit [picks up the latest look and feel](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass) when rebuilt with the latest tools.

![Engraving of a tall cheval mirror in a carved wooden frame](./2.webp)

In a web shell you draw everything yourself. That is an advantage when the brand wants one identical app on Mac, Windows and the web. It is a cost on the Mac, where long-time users notice small things: how a list scrolls, how text is selected, whether the menus hold what they expect.

Accessibility deserves its own line in the plan. In a web shell, support for screen readers and keyboard-only use has to be built and tested like any other feature.

Who your buyers are settles this. People who pay for a Mac utility often chose the Mac for its feel. An internal tool for 30 employees has no such audience.

## Speed of development and team skills

Electron's strongest argument is people. Web developers are usually easier to find than Swift developers, and a team that already has a web product can reuse much of it. If Windows matters, one codebase for both is a large saving.

Native has a narrower argument. For a Mac-only product, a developer who knows SwiftUI is not slower, and the standard parts of the interface take little code. The cost appears the day you want Windows, because that is a separate project.

AI coding tools shorten both routes, with the limits I described in [vibe coding for founders](/blog/vibe-coding-for-founders). Whichever stack you pick, the first version should be small, and I wrote about cutting it down in [an MVP in six to twelve weeks](/blog/mvp-in-twelve-weeks).

Upkeep differs as well. An Electron app has to follow new releases of Electron, because the browser engine inside it needs security updates. A native app has to be checked against each new version of macOS.

The question I find most useful is who will maintain the app in year 3. Choose the stack that person knows.

## Distribution

There are two shops for a Mac app, and both stacks can use either.

| | Mac App Store | Direct from your site |
| --- | --- | --- |
| Apple's check | App Review for each version | An automated notarisation scan |
| Sandbox | Required | Optional |
| Payments | Handled by Apple for a commission | Your own payment provider |
| Licences | Handled by Apple | Your own licence keys |
| Updates | Delivered by the Store | Your own update mechanism |
| Finding customers | Store search, plus your marketing | Your marketing only |

The sandbox row decides more than it seems to. Apple states that to distribute through the Mac App Store [you must enable the App Sandbox](https://developer.apple.com/documentation/security/app-sandbox), which limits an app to the system resources it has declared. Apps that work deep in the system often cannot do their job inside it.

Outside the Store, Apple asks you to sign the app and submit it for [notarisation](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution), an automated scan for malicious content that is not App Review. Everything else is yours to build. Dotwatt has its own licensing, updates and payments, and that is the work the direct route asks for.

Selling directly also makes you the seller, with refunds and sales tax to handle. Some payment providers act as the legal seller and take that over for a higher fee. Ask an accountant which arrangement suits your country.

![Engraving of a brass seal stamp beside a sealed envelope with a ribbon](./3.webp)

On commission, Apple's [Small Business Program](https://developer.apple.com/app-store/small-business-program/) sets it at 15% for developers who earned up to 1 million USD in the prior year, at the time of writing. The standard rate above that threshold is higher. Check the current terms, since these rules change.

## An example with made-up numbers

Take a Mac utility priced at $29 that sells 1,500 copies in its first year, built by one developer who costs $3,000 a week.

**The stack.** Say the native build takes 10 weeks, or $30,000, and an Electron build by a web developer takes 8 weeks, or $24,000. For a Mac-only product, native costs $6,000 more.

Add Windows and the picture turns. Electron needs perhaps 2 more weeks, for $30,000 in total. Native needs a second project of 9 weeks, for $30,000 + $27,000 = $57,000. The gap is $27,000 in Electron's favour.

**The shop.** Revenue is 1,500 × $29 = $43,500.

| | Mac App Store | Direct |
| --- | --- | --- |
| Fees in year 1 | 15% = $6,525 | 5% + $0.50 a sale = $2,925 |
| One-off build of licensing and updates | $0 | 2 weeks = $6,000 |
| Left in year 1 | $36,975 | $34,575 |
| Left in year 2, same sales | $36,975 | $40,575 |

The direct fee is a made-up payment provider rate: 5% of $43,500 is $2,175, plus 1,500 × $0.50 = $750. In year 1 the Store leaves $2,400 more. From year 2 the direct route leaves $3,600 more each year, so the licensing work pays back in 6,000 ÷ 3,600 = 1.7 years.

The table leaves out the customers that Store search might bring and the ones your own site might convert better. Put your own guess for both into the sales line before deciding.

Neither answer is obvious before the arithmetic, which is the reason to do it.

## What the comparison leaves out

There are middle routes. [Tauri](https://tauri.app/start/), for example, builds the interface with web technology but uses the system's own web view instead of shipping a browser, and says a minimal app can be under 600KB. Other cross-platform toolkits exist as well. The same five points apply to each of them: system access, memory, look, skills and distribution.

The comparison also ignores the builder. A good developer in either stack beats an average one in the other, and the made-up weeks above will differ for your team. Ask for real estimates.

![Engraving of an open carpenter's toolbox with a saw, plane and mallet](./4.webp)

Last, Apple's rules are not fixed. Commission terms, sandbox requirements and notarisation have all changed over the years, so read the current documentation before you commit to a shop.

## A decision rule

Choose **native** when the product is for Apple devices only, when its main feature is a system feature, when it runs in the background all day, or when the buyers pay for polish.

Choose **Electron** or a similar shell when Windows and Mac are both needed from the first release, when a web app and a web team already exist, or when the app is mostly forms, lists and content.

Choose the **Mac App Store** when the app fits inside the sandbox and you would sooner pay a commission than build payments, licences and updates. Choose **direct** when the app needs access the sandbox does not allow, or when you want your own customer list and pricing. Some products do both.

## Common questions

### Is Electron bad for Mac apps?

No. Well-known products are built with it. It usually costs more memory and gives a less native feel, and it repays that with one codebase for several systems. Whether that trade is good depends on the product.

### Can an Electron app be sold on the Mac App Store?

Yes. Electron's documentation includes a guide to Mac App Store submission. The sandbox requirement applies in the same way, and some features are switched off in that build.

### Is SwiftUI enough to build a full Mac app?

For most apps it is, with Apple's older AppKit framework available for the corners SwiftUI does not reach. Dotwatt is written in Swift and SwiftUI.

### Do I need the Mac App Store to sell a Mac app?

No. You can sell from your own site if you sign and notarise the app and take care of payments, licences and updates yourself. That is more work at the start and more control afterwards.

Write down the 5 things your app must do that a website cannot, and the stack usually chooses itself. If you would like to talk a product through, [get in touch](/contact).
