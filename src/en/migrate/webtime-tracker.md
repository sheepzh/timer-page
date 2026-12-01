---
title: "Move Your Webtime Tracker History Into Time Tracker"
description: "Export your Webtime Tracker data and import it into a free Chrome, Edge and Firefox tracker. Four steps, no account, and the site-by-site history is kept."
---

# Move Your Webtime Tracker History Into Time Tracker

Switching trackers usually means starting the chart from zero. The import is four steps and takes about five minutes.

## What carries over

| Data | Result after import |
| --- | --- |
| Time per site, per date | Kept; the reports and charts rebuild from it |
| Visit counts | Kept where the export carries them |
| Domain and site names | Kept |
| Your Webtime Tracker settings and limits | Not applicable; Webtime Tracker has no limit rules |
| Screenshots and the icon timer | Those are Webtime Tracker's interface, not data |

The history you keep is the raw per-site record, so anything computed from it, such as daily averages, trends over weeks and time-of-day distribution, appears once the import finishes.

## Step 1 — Export from Webtime Tracker

Webtime Tracker's listing states two export routes: **backup and restore**, and **export to CSV**. Either format works on the import side (`.csv` or `.json`), so use whichever its backup section offers and keep the file where you can find it.

## Step 2 — Install Time Tracker

Install from your browser's store; the [install page](/en/install) has the Chrome Web Store, Firefox Add-ons and Edge Add-ons links. No account is created, and nothing is uploaded during or after the import.

## Step 3 — Import the file

In the extension dashboard, open **Data Migration** and press **Restore from Webtime Tracker**. The dialog has two steps:

1. **Select data** — choose the file you exported. A preview of the parsed records appears before anything is written.
2. **Confirm data** — pick a conflict resolution:
   - **Overwrite** replaces local records for the same site and date with the imported values
   - **Accumulate** adds the imported values to what is already stored

If this is a fresh install, the two options behave the same, because there is nothing to conflict with. The distinction matters when you import into a browser that has been tracking for a while.

One caution about **Accumulate**: it adds rather than replaces, so importing the same export twice counts those days twice. Import each file once.

## Step 4 — Check the result

Open the **Record** page and confirm the dates you expected are there, then look at the dashboard for the totals. Old dates that were previously empty are the signal that the import worked.

If the import reports nothing:

- Confirm the file is the CSV or JSON export, not a screenshot or the extension's own backup of settings
- Confirm the export came from Webtime Tracker; the same dialog handles Web Activity Time Tracker (CSV) and History Trends Unlimited (TSC), and each needs its own format
- Re-export with the full date range selected, if Webtime Tracker's export offers a range

## What you gain after the import

The imported records feed the limit rules: a **Daily limit** per site, a **Time limit per visit**, **Blocked periods** for hours you do not want to browse, and **Focus & Pomodoro** sessions. A tracker alone does not enforce anything, and a limiter alone has no history to set the numbers from.

If your current tool is a limiter rather than a tracker, see the [Limit extension comparison](/en/blog/limit-alternatives); those rules have to be rebuilt rather than imported. The full import and export format reference is in [Data Sync](/en/guide/data).

## Related reading

- [Webtime Tracker Alternatives with Data Import](/en/blog/webtime-tracker-alternatives)
- [How to Track Time Spent on Websites in Chrome, Edge and Firefox](/en/blog/how-to-track-time-spent-on-websites)
- [Site Limits and Blocking](/en/guide/basic/limit)
