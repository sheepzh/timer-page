---
title: "Limit Extension Alternatives: Caps, Blocked Hours and the Report"
description: "Compare Limit - Set Limits for Distracting Sites with a free alternative that also records usage. Covers blocked periods, per-visit caps, unlock verification and path-level rules."
---

# Limit Alternatives: Set Caps and See What They Save

Limit - Set Limits for Distracting Sites does one thing: you give a site a number of minutes, and when the minutes are gone the page is covered. The listing states 60,000 users, a 4.7 rating from 819 reviews, and 649 KiB, read in December 2026. Version 1.0.3 was published on 3 October 2023.

That covers the enforcement side of a distraction problem and little else. It shows today's usage but keeps no history, so after a week of blocking you still cannot say whether the cap was set too loose, too tight, or aimed at the wrong site. The comparison below is built from Limit's public listing and from reviews users have left on it, followed by the alternative that closes those gaps.

## What Limit gets right

Reviewers call the setup simple: name a site, give it a number of minutes, and stop thinking about it. It is free, it asks for nothing on the account side, and it works the same way on any Chromium browser.

If your problem is one site, one daily number, and you have no interest in reports, Limit remains a reasonable choice.

## Where it stops

| Need | Limit today | Source |
| --- | --- | --- |
| Block a site for part of the day | No hour-of-day scheduling; a reviewer asks for a hard block after 9pm | Review, 2 Jan 2024 |
| In-page warning before the block | System notification before expiry, but no in-page reminder; a reviewer asks for a pre-warning alarm | Review, 1 Jul 2024 |
| A lock that stops a one-click bypass | No password or other verification reported; reviewers ask for a password lock | Review, 9 Dec 2024 |
| Block part of a site | Rules target whole sites; a reviewer wants to exclude the YouTube Music subdomain while limiting YouTube | Review, 2 Aug 2024 |
| Usage history | Today's usage and remaining time shown; no historical reports, which a reviewer asks for | Review, 13 Jan 2023 |
| Browsers other than Chrome | Chrome only; a reviewer asks for cross-device limits through the vendor's Freedom app | Listing; review, 17 Oct 2024 |
| Updates | Version 1.0.3, published 3 October 2023 | Listing |

The pattern behind that table runs in two directions. Most of the one- and two-star reviews do not ask for features at all; they report a counter that stands still, a number that does not match the site, or a block that never arrives. The feature gaps in the table are the smaller part.

Those complaints point at the same structure: enforcement without measurement has nothing to check itself against, and the reviews describe what that looks like from outside.

## How the alternative maps onto each gap

<a href="/en/install" target="_blank" rel="noopener">Time Tracker - Web Habit Builder</a> is free, open source (MIT), and runs on Chrome, Edge and Firefox. It started as a tracker, and the limit layer reads the records the tracker writes: a cap is a rule checked against measured time, and both the block and the number on screen come from those same records. Because of that order, a rule can be rewritten a week later and the dashboard still shows how the old rule played out.

Rules combine a restricted URL with more than one constraint: **Daily limit** and **Weekly limit** for the budget, **Time limit per visit** so a quick check stays quick, **Blocked periods** for windows like 9:00–12:00 on workdays, and **Focus & Pomodoro** sessions that hold restricted sites closed while a session runs. **Delay count** lets a rule allow a fixed number of postponements before the block is final.

The request to limit YouTube while keeping YouTube Music open is a granularity problem. Rules match URL patterns, so limiting `www.youtube.com` leaves `music.youtube.com` outside the rule; patterns also reach into paths, which separates the home feed from Shorts. The URL field accepts wildcards for subdomains and subpages, with `+` as a prefix to exclude subpages from a rule.

Several reviewers ask for a limit that cannot be switched off in two clicks. A triggered rule can require verification: a password, a custom question, retyping text within a time limit, a six-digit code from an authenticator app, digits from the decimal part of π, or a set phrase. When a rule is marked **Locked**, verification applies even outside its trigger, and strict mode says so in the interface: "Triggered, no operation is allowed before release!"

The other request is an in-page warning, not just a system notification. A reminder shows "Less than N minutes until the time limit!" inside the page before the end. It is off by default, five minutes ahead unless you change it in the options.

Then there is the question that only appears after a week of use: whether the cap was the right size. Because limits sit on the same data as tracking, the dashboard can show time per domain by date and hour, **Busiest time of day**, **Longest idle period**, **Daily trends**, and two scores, **Busyness** and **Focusness**. When a cap keeps getting postponed, the hour breakdown shows which hours the site actually took.

## Limit, or this extension, in one table

| Capability | Limit | Time Tracker - Web Habit Builder |
| --- | --- | --- |
| Daily cap per site | Yes | Yes (Daily, Weekly, per visit) |
| Blocked hour windows | Not reported | Yes (Blocked periods) |
| Warning before blocking | System notification, no in-page reminder | Optional in-page reminder, off by default, 5 minutes ahead |
| Unlock verification | Not reported | Six methods, plus Locked rules |
| Subdomain and path targeting | Site level | URL patterns, wildcards, subpage rules |
| Usage statistics | Today's usage only, no history | Domain, date, hour reports and habit scores |
| Browsers | Chrome | Chrome, Edge, Firefox |
| Price | Free; the vendor's other app is paid | Free, MIT licensed |

Other tools solve adjacent slices. StayFree bundles blocking with usage reports and a heavier feature set; LeechBlock NG offers deep rule scheduling for people who write their own rules; Freedom is a cross-platform service built around a paid subscription. Each fits when its main strength is the thing you need.

## Setups people actually run

A few combinations cover most of the requests that show up in reviews of both extensions:

- **Doomscrolling at night**: a daily limit on the social feeds, plus a blocked period from 22:00 to 07:00, so the decision is made once in the afternoon instead of every hour after dinner
- **Studying**: one blocked period covering the study block, with Focus & Pomodoro running inside it, so the site stays closed for the whole block
- **Work laptop**: per-visit caps on news sites, a weekly limit on the one site that eats whole afternoons, and no daily cap at all, because a workday is not a flat budget
- **A browser shared by two people**: verification on the rules you want to keep, so a limit does not depend on whoever opens the laptop next

None of these need an account, and the rules stay on the device. If the goal is measurement alone rather than enforcement, the [local-only tracker comparison](/en/blog/screen-time-tracker-without-account) covers that side.

## Moving your rules over

Limit's listing does not describe an export, so switching means rebuilding rules, not importing them. Five rules is a five-minute job. If you also run Webtime Tracker for tracking, its history can be imported instead of rebuilt.

## Related reading

- [Webtime Tracker Alternatives with Data Import](/en/blog/webtime-tracker-alternatives)
- [How to Limit Time on Websites in Chrome (YouTube, Any Site)](/en/blog/limit-time-on-youtube-websites)
- [Website Blocker for Chrome: Block Distracting Sites Free](/en/blog/website-blocker-chrome)
- [Move Your Webtime Tracker History Over](/en/migrate/webtime-tracker)
- [FAQ](/en/faq)
