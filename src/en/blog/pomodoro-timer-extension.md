---
title: "Pomodoro Timer Extension for Chrome, Edge and Firefox"
description: "A free Pomodoro timer inside your browser. Set focus and break lengths, keep distracting sites closed while the session runs, and see where the time went."
---

# A Pomodoro Timer in Your Browser, With the Distractions Held Closed

The classic setup fails in a specific place. You start a 25-minute timer on your phone, and when the break arrives you pick the phone up to stop it. Two notifications later you are in a feed, and the second pomodoro never starts.

A timer that lives in the browser has a different job: it can hold the distracting sites closed while the session runs, so the break does not turn into a tab you did not intend to open.

## What the Pomodoro mode does

<a href="/en/install" target="_blank" rel="noopener">Time Tracker - Web Habit Builder</a> is a free, open-source time tracker for Chrome, Edge and Firefox with two focus methods built in.

| Method | You set | It runs |
| --- | --- | --- |
| **Pomodoro** | Focus Time and Break Time | Repeating work/break cycles, with a notification at each switch |
| **Deep Focus** | One duration | A single uninterrupted stretch, no break cycle |

Both are the same idea at different granularity. Pomodoro for a morning of small tasks, Deep Focus for the one task that needs ninety minutes and no interruptions.

The notifications are plain: "Take a short break. You earned it!" when the focus block ends, "Break is over. Time to focus again!" when it is time to come back, and a completion message when the whole session finishes. While a session runs, the popup shows it as active, so you can tell at a glance whether you are inside a block or between them.

## The part a standalone timer cannot do

During a Focus or Pomodoro session, sites covered by your rules stay blocked. That is the whole reason to run the timer inside the browser instead of on a phone or a kitchen clock.

Combine it with the rule types and you get something a timer app has no access to:

- **Blocked periods** for the hours you work, with the session running inside them
- A **daily limit** on the feed you keep checking, so even outside a session it has a budget
- A **per-visit cap**, which is the one that catches "just checking quickly"

Rules match URL patterns rather than a fixed site list, so `www.youtube.com/shorts` can be closed while the watch page stays open, and a `+` prefix excludes specific subpages from a wider rule. The [control guide](/en/guide/basic/limit) covers the rest.

## Setting up a session

1. Install the extension; no account, no subscription
2. Create a rule for the site that breaks your focus, with blocked periods or a daily cap
3. Open the focus section, choose **Pomodoro**, set Focus Time and Break Time
4. Start the session. Restricted sites stay covered until it ends

Start with the textbook 25/5 if you have no preference, then change it. Twenty-five minutes is a convention, not a finding, and a break length that leaves you still reading the feed is a break length that is too long.

## Afterwards, the numbers

The timer tells you a session happened. The tracker tells you what it was worth.

Because time is recorded per website automatically, the report shows whether the focus block went to the document or to a research tab that became an hour of video, and whether your longest continuous stretch was actually long. You can also see the hours where sessions kept failing, which is usually a scheduling problem rather than a discipline one.

All of it stays in your browser's local storage. Nothing is uploaded, and the code is MIT-licensed, so the claim is checkable.

## Where it stops

- Browser only. It does not block apps on your phone, and it does not run on Chrome for Android, which has no extension support at all
- Firefox for Android does support extensions, including site blocking
- No account, no cloud sync of its own; backups go to a WebDAV server, a private Gist or Obsidian if you want them, on your terms

If you want the tracking side explained first, read [how to track time spent on websites](/en/blog/how-to-track-time-spent-on-websites). If you want the sites closed all day rather than during sessions, that is a [website blocker](/en/blog/website-blocker-chrome) setup instead.

## Related reading

- [How to Limit Time on Websites in Chrome (YouTube, Any Site)](/en/blog/limit-time-on-youtube-websites)
- [Website Blocker for Chrome: Block Distracting Sites Free](/en/blog/website-blocker-chrome)
- [The Best Time Tracking Chrome Extensions in 2026](/en/blog/best-time-tracking-chrome-extensions-2026)