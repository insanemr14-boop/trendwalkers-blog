---
title: "How to Set Up Key Events in GA4: Track Leads and Sales for a Small Business"
description: "GA4 now calls conversions key events. A step-by-step guide to choosing which actions to track, marking events as key events in Admin, the 30 key event limit, the renaming trap that removes key event status, and importing key events into Google Ads as conversions."
excerpt: "If GA4 cannot tell you how many enquiries your website produced last month, this is the fix. Choose your key events, mark them correctly and avoid the renaming mistake that silently breaks tracking."
seoTitle: "GA4 Key Events Setup: Track Leads and Sales (Step by Step)"
seoDescription: "Set up key events in GA4 to track form leads, calls and sales. How to mark events, the 30 key event limit, the renaming trap, and importing into Google Ads."
author: ads-desk
category: analytics
tags: ["ga4", "google-analytics", "key-events", "conversion-tracking", "google-ads"]
type: guide
publishDate: 2026-12-14
heroAlt: "Setting up key events in GA4"
faq:
  - question: "What is the difference between a key event and a conversion in GA4?"
    answer: "Google Analytics now calls the important actions you track key events. The word conversion is reserved for Google Ads, where a key event imported from Analytics is used for campaign reporting and bidding."
  - question: "How many key events can I have in GA4?"
    answer: "Standard Google Analytics properties can have up to 30 key events. Analytics 360 properties can have up to 50."
  - question: "Why did my GA4 key event stop counting?"
    answer: "A common cause is renaming the event. Google's help documentation says renaming an event that is a key event removes its key event status, so you must mark the newly named event as a key event again."
  - question: "Do I need Google Tag Manager to track form submissions?"
    answer: "Not always. GA4 enhanced measurement can detect some form interactions automatically, but it is not reliable for every form. For dependable lead tracking, most sites fire a dedicated event such as generate_lead when the thank-you page loads or the form confirms success, either through Tag Manager or the form plugin."
---

**Quick answer:** In GA4, the actions that matter to your business are called **key events** (the word "conversion" now belongs to Google Ads). Pick **two to five actions** that mean money, such as a form lead, a call click or a purchase. Make sure each fires as an event, then go to **Admin > Data display > Events** and **mark it as a key event**. You can have **up to 30**. **Never rename** a key event without re-marking it.

![In this article: Key events vs conversions; Choosing what to track; Marking key events; The renaming trap; Importing into Google Ads](/images/articles/ga4-key-events-setup-small-business-outline.webp)

## Key events or conversions?

Google Analytics renamed conversions to **key events**. Google's help pages now describe key events as events that measure actions important to your business, and reserve the term **conversion** for ad campaign performance and bidding in Google Ads.

In practice:

- **Key event** = something you track in GA4, such as `generate_lead`.
- **Conversion** = a key event imported into Google Ads so campaigns can report on and optimise for it.

## Which actions should be key events?

Only actions that lead directly to revenue. A common mistake is marking everything, which makes reports meaningless. For most small businesses, choose from:

| Business type | Good key events |
|---|---|
| Service business, clinic, agency | Contact form submitted, quote request, booking made |
| Local shop or restaurant | Directions click, booking, order placed |
| Online store | Purchase, and possibly begin checkout |
| B2B | Demo request, brochure download with email |

Things that are usually **not** key events: page views, scroll depth, time on site, newsletter footer clicks without a signup. They are useful to look at, but they are not outcomes.

## Step 1: Make sure the event exists

A key event is just an event you have flagged. So first check it is being collected.

1. In GA4, go to **Reports > Engagement > Events**, or **Admin > Data display > Events**.
2. Look for the event name. Recommended names include `generate_lead` for leads and `purchase` for sales.
3. If it is not there, it needs to be set up. The most reliable method for forms is to fire the event when the **thank-you page loads** or when the form plugin confirms success. You can do this in **Google Tag Manager** or, for many WordPress form plugins, with a built-in GA4 integration.

Use **DebugView** (Admin > Data display > DebugView) while you submit a test form to confirm the event arrives.

## Step 2: Mark it as a key event

According to Google's guide to [marking events as key events](https://support.google.com/analytics/answer/13128484):

1. Go to **Admin**.
2. Under **Data display**, click **Events**.
3. Find your event and click the **star** icon (or toggle **Mark as key event**).

You can also create a new key event directly from the **Key events** page with **New key event**, typing the exact event name. This is useful if the event has not fired yet.

From that point, GA4 counts it as a key event. It does not reclassify past data before you marked it.

## How many key events can you have?

A standard GA4 property allows **up to 30 key events**; Analytics 360 allows 50. Small businesses rarely need more than five.

## The renaming trap

Google's documentation on [modifying events](https://support.google.com/analytics/answer/10085872) contains a detail that breaks a lot of tracking: **renaming an event that is a key event removes its key event status.** Changing only its parameters keeps it.

So if a developer changes `form_submit` to `generate_lead` during a site update, your lead count in GA4 drops to zero overnight and nobody notices for weeks. After any rename, go back to Admin and mark the new name as a key event.

## Step 3: Import key events into Google Ads

If you run Google Ads, import your key events so campaigns can optimise toward leads rather than clicks.

1. **Link** your GA4 property and Google Ads account (Admin > Product links > Google Ads links).
2. In Google Ads, go to **Goals > Conversions > New conversion action > Import > Google Analytics 4 properties > Web**.
3. Select your key events.

Google's help notes that an event must be a key event in GA4 before it can be imported, and that name changes can take up to 24 hours to appear in Google Ads.

## How do you check it is working?

- Submit a real test lead and confirm it appears in **DebugView**, then in the **Key events** column in reports the next day.
- Compare GA4 key events with the leads that actually arrived in your inbox or CRM for the same week. They will never match exactly (ad blockers, consent choices), but a big gap means something is broken.
- Add a monthly calendar reminder to check the count. A sudden drop to zero is almost always a tracking break, not a business problem.

## The bottom line

GA4 only becomes useful once it knows what a good visit looks like. Pick the few actions that mean money, mark them as key events, protect them from renames and connect them to Google Ads. Then your reports answer the one question that matters: which channels bring customers.

If your analytics does not show where your leads come from, [Trend Walkers](https://trendwalkers.in/) can set up tracking that does.
