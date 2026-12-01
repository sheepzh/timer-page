---
title: "Webtime Tracker Alternatives with Data Import"
description: Compare free cross-browser trackers and move your history from Webtime Tracker or Web Activity Time Tracker into a Chrome, Edge or Firefox extension.
---

# Webtime Tracker Alternatives: Free, Cross-Browser, Import Your Data

Webtime Tracker is a well-known Chrome extension for seeing how much time you spend on websites. It does one job simply, and many people like it. But depending on why you're searching for an alternative (more features, another browser, keeping the history you already have, or different privacy guarantees), there are several options worth knowing.

Below is a comparison based on each tool's public store listing, followed by guidance on picking the right one for your situation.

## At a glance

| Tool | Browsers | Blocking/limits | Data storage | Free |
| --- | --- | --- | --- | --- |
| Time Tracker - Web Habit Builder | Chrome, Edge, Firefox | Yes: daily, per-visit, time windows | Local only | Yes, open source |
| Web Activity Time Tracker | Chrome | Yes, plus Pomodoro | Local | Yes |
| StayFocusd | Chrome | Yes: time restrictions | Local | Yes |
| ActivityWatch | Desktop app + extensions | No (tracking/analysis focus) | Local | Yes, open source |
| Webtime Tracker | Chrome, plus a separate Firefox add-on | No: tracking and stats focus | Local | Yes |

Feature notes are based on the tools' own public descriptions; check each store listing for current details.

## 1. Time Tracker - Web Habit Builder: the closest all-in-one replacement

<a href="/en/install" target="_blank" rel="noopener">Time Tracker - Web Habit Builder</a> covers Webtime Tracker's core (automatic per-website time statistics) and adds the pieces you'd otherwise install separately:

- **Full tracking analytics**: daily and historical reports per site, trends over weeks, and time-of-day distribution (see the [analysis guide](/en/guide/basic/analysis))
- **Actionable limits**: daily limits, per-visit caps and blocked periods for any URL pattern ([how it works](/en/blog/limit-time-on-youtube-websites))
- **Chrome, Edge and Firefox from one project**: Webtime Tracker ships a Chrome extension and a separate Firefox add-on, and no Edge build of its own
- **Local-only and open source**: MIT-licensed, stores everything in your browser's local storage, zero accounts
- **Direct import from Webtime Tracker**: as described below, you can bring your history along

It is a richer tool, so the dashboard has more surface than Webtime Tracker's minimal view. That surface is the cost of adding limits and reports to a tracker. If a single pie chart in one Chrome profile is the whole requirement, the minimal tool is still the better fit.

## 2. Web Activity Time Tracker: similar scope, Chrome only

Web Activity Time Tracker also combines tracking with site blocking and adds a Pomodoro timer. If you're happy on Chrome and want a slightly different interface, it's a reasonable candidate. It doesn't support Firefox or Edge, so it doesn't solve the multi-browser problem.

## 3. StayFocusd: the veteran for restriction

StayFocusd has been around for many years and focuses on restricting time on distracting sites rather than deep analytics. It's Chrome-only and tracking reports are basic. Choose it if restriction is your only goal; skip it if you also want the measurement side (you'd need a second extension for that).

## 4. ActivityWatch: open source beyond the browser

ActivityWatch is an excellent open-source tracker that runs as a desktop application and monitors apps and websites system-wide, fully locally. Pick it if you want tracking that goes beyond the browser. If your concern is mainly browsing habits, a pure extension is lighter to install and maintain — no background app, and it works identically on any OS.

## What Webtime Tracker does well

The listing is short but specific, and several items are worth knowing before you decide to replace it:

- **Backup and restore, export to CSV**, so the history is not locked in
- **Works offline**, with no account and no ads
- **Precise algorithm** that measures only while the Chrome window is active, not while another window covers it
- **Idle time interval** you can adjust, and an option to keep tracking while media plays
- **Screenshots** of the statistics view for sharing
- **A time tracker in the icon**, so the number is visible without opening anything
- Today overview, daily averages and all-time statistics
- 38.36 KiB, which is small even by extension standards

The listing describes no limits, no per-hour breakdown, and no way to carry the history to another device short of a backup file.

## Side by side

| Capability | Webtime Tracker | Time Tracker - Web Habit Builder |
| --- | --- | --- |
| Per-site time tracking | Yes | Yes |
| Today, daily average, all-time totals | Yes | Yes |
| Trends and time-of-day breakdown | Not in the listing | Yes, by date and hour |
| Daily and weekly limits | No | Yes (Daily limit, Weekly limit) |
| Per-visit cap | No | Yes (Time limit per visit) |
| Blocked hour windows | No | Yes (Blocked periods) |
| Focus sessions | No | Yes (Focus & Pomodoro) |
| Verification on rules | Not applicable, there are no rules | Six methods, plus Locked rules |
| Subdomain, path and subpage rules | Not reported | URL patterns, wildcards, subpage rules |
| Import from other trackers | Not reported | Webtime Tracker, Web Activity Time Tracker, History Trends Unlimited |
| Backup and CSV export | Yes | Yes |
| Idle pause | Yes, interval adjustable | Yes, interval adjustable |
| Counting while media plays | Yes, as an option in the Chrome listing | Yes, set per site |
| Browsers | Chrome extension, separate Firefox add-on | Chrome, Edge, Firefox |
| Account | None | None |
| License | Not stated in the Chrome listing | MIT |

Every entry in the Webtime column comes from its Chrome Web Store listing. Where the listing is silent the cell says "not reported", which means the capability is not described, not that it was tested and found missing. The Firefox add-on repeats the same feature list without the media-tracking option.

## Does Webtime Tracker work on Firefox?

Yes, as a separate add-on. The same author publishes it on Firefox Add-ons: version 2.0.3, released 9 April 2023 and last updated 10 April 2023, 1,031 daily users, 4.1 from 22 ratings, Firefox 48 and later. Its description repeats the Chrome feature list without the media-tracking option.

The two builds are separate installs with separate local storage, and neither syncs with the other, so a week split across Chrome and Firefox stays two histories until a backup file moves one into the other. Edge has no build of its own and installs the Chrome extension.

Time Tracker - Web Habit Builder runs in all three browsers and reads the Webtime Tracker export, so the months you already recorded can move to the browser you actually use instead of staying behind in the other one.

## Why the permission prompt says "read and change your data"

Chrome shows the same warning for every extension that injects a script into pages, and both of these extensions ask for site access: a limit has to be enforced inside the page it covers. The prompt describes what the code is allowed to reach, not what it does with it, so reading it as evidence of malware misreads a warning shown for nearly all tracking extensions, including this one.

The question worth asking is not whether the prompt appears but where the data goes. Time Tracker - Web Habit Builder stores everything in `chrome.storage.local`, sends nothing to a server, requires no account, and publishes its source under MIT, so the claim can be checked instead of trusted.

## Which one should you pick?

- **You want track + analyze + limit in one free tool, across Chrome/Edge/Firefox** → Time Tracker - Web Habit Builder
- **You only need simple stats and never want to block a site** → keep what you have; switching buys you nothing
- **You want a desktop-wide, open-source solution** → ActivityWatch

## Migrating without losing your history

Time Tracker includes an import tool that reads exports from **Webtime Tracker** (CSV or JSON), **Web Activity Time Tracker** (CSV) and **History Trends Unlimited** (TSC). The export is one button inside Webtime Tracker's own backup section; after that, import it and choose whether the imported records overwrite or accumulate on top of what is already stored.

The steps, in order:

1. Open Webtime Tracker and use its export or backup action to write a CSV (or JSON) file
2. Install Time Tracker from your browser's store
3. In the dashboard open **Data Migration**, press **Restore from Webtime Tracker**, choose the file and pick **Overwrite** or **Accumulate**
4. Check the **Record** page for the dates you expect

Site names, dates and per-site durations survive the move, so the reports pick up where Webtime Tracker stopped. The [migration walkthrough](/en/migrate/webtime-tracker) covers the same steps with what to check after each one, and [Data Sync](/en/guide/data) documents the export format in both directions.

The <a href="/en/install" target="_blank" rel="noopener">install page</a> has the store links.

## Related reading

- [How to Track Time Spent on Websites in Chrome, Edge and Firefox](/en/blog/how-to-track-time-spent-on-websites)
- [Screen Time Tracker Without an Account: Local-Only Options](/en/blog/screen-time-tracker-without-account)
- [FAQ](/en/faq)
