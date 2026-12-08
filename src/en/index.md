---
# https://vitepress.dev/reference/default-theme-home-page
layout: home
title: Website Time Tracker for Chrome, Edge and Firefox
titleTemplate: false
description: Track time on every website in Chrome, Edge or Firefox. Free, open source, no account, data stays local. Daily limits and an optional data password.

hero:
    name: 'Time Tracker for Browser'
    text: See how much time you spend on each website
    tagline: Free, open-source website tracking with local data. Set daily limits or blocked periods in Chrome, Edge and Firefox.
    actions:
        - theme: brand
          text: Install
          link: ./install
        - theme: alt
          text: Guide
          link: ./guide/start

features:
    - title: Tracking
      details: Every site you open accumulates time on its own, second by second. Filter the records by domain, by date or by hour of the day.
    - title: Analysis
      details: Reports show your most-visited sites, your busiest hours and your longest idle gaps, so the numbers point at something you can change.
    - title: Control
      details: Set a daily cap, a per-visit cap or blocked hours for any site. When the budget runs out, the page is covered until the next day unless you unlock it on purpose.
---

<RatingModule title="Browser Ratings"/>
<Testimonials />

## Tracking time per site, not per browser

Chrome remembers which pages you opened. It does not record how long each one stayed open. A Chrome usage tracker does that by timing the active tab, so an hour on Reddit and an hour in a code editor end up as two separate entries. The extension runs on its own; there is no timer to start.

Edge and Firefox use the same data model, so a week split across two browsers can be combined into one report through [backup and restore](/en/guide/data). History from Web Activity Time Tracker or Webtime Tracker can be [imported instead of rebuilt](/en/blog/webtime-tracker-alternatives), and the [migration walkthrough](/en/migrate/webtime-tracker) covers the export and import steps.

## What the reports show

Daily and weekly views break time down by domain, by date and by hour of the day. If a site takes forty minutes, the hour breakdown shows whether those minutes were spread across the morning or concentrated in one session.

Limits apply to the same records. [Daily and per-visit caps](/en/guide/basic/limit) can be set for any domain, along with blocked time ranges, and they are enforced when the budget runs out rather than only reported afterwards.

## Where to start

[How to track time spent on websites](/en/blog/how-to-track-time-spent-on-websites) covers installation and the first report. If you are choosing between tools, the [Chrome time tracking extension roundup](/en/blog/best-time-tracking-chrome-extensions-2026) compares six of them. For the privacy question, [screen time tracking without an account](/en/blog/screen-time-tracker-without-account) covers what stays on the device.

The extension is free, MIT licensed and about 1 MB. <a href="/en/install" target="_blank" rel="noopener">Install it</a> and the current site starts accumulating time from that moment.