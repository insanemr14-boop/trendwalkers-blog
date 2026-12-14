---
title: "Search Console API Now Reports AI Overviews and AI Mode Traffic: How to Use It"
description: "On December 9, 2026 Google added a generativeAi scope to the Search Console Search Analytics API, with clicks, impressions and CTR from AI Overviews, AI Mode and Discover back to May 18, 2026, and opened platform properties for TikTok, Instagram, X and YouTube to the API."
excerpt: "You can now pull AI Overviews and AI Mode clicks into your own reports. Here is what the new generativeAi scope returns, what it leaves out, and how to start using it."
seoTitle: "Search Console API generativeAi Scope: AI Overviews Data"
seoDescription: "Google's Search Console API now returns AI Overviews and AI Mode clicks, impressions and CTR via scope=generativeAi, with data from May 18, 2026. What it includes and its limits."
author: search-desk
category: google-updates
tags: ["search-console", "ai-overviews", "ai-mode", "reporting", "api"]
type: news
publishDate: 2026-12-14
trending: true
heroAlt: "Search Console API generative AI data"
faq:
  - question: "How do I get AI Overviews data from the Search Console API?"
    answer: "Send a searchanalytics.query request with the new optional scope parameter set to generativeAi. It returns clicks, impressions and CTR from generative AI features in Search and Discover."
  - question: "How far back does the generative AI data go?"
    answer: "Google says historical data for the generativeAi scope goes back to May 18, 2026."
  - question: "Can I see which queries triggered an AI Overview?"
    answer: "No. Google's announcement says average position and query-level breakdowns are not included in the generative AI data."
  - question: "Will this break my existing Search Console reports?"
    answer: "No. The scope parameter is optional and Google says existing integrations keep working without any changes."
---

**Quick answer:** Since **December 9, 2026**, the Search Console **Search Analytics API** accepts an optional **`scope`** parameter. Set it to **`generativeAi`** and you get **clicks, impressions and CTR** from AI Overviews and AI Mode in Search, and from generative AI features in Discover, with history back to **May 18, 2026**. **Queries and average position are not included.** Social and video **platform properties** are now available in the API too.

![In this article: What was announced; What the data includes; What it leaves out; Platform properties; How to start](/images/articles/search-console-api-generative-ai-data-outline.webp)

## What did Google announce?

In a [Search Central blog post](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms) dated December 9, 2026, Search Advocate Daniel Waisberg announced two API changes:

1. **Generative AI performance data** in the Search Analytics API.
2. **Platform properties** (TikTok, Instagram, X and YouTube) in the Search Console APIs and the BigQuery bulk export.

This follows the reporting changes Google made in the Search Console interface the week before, covered in [our summary of Google's December AI search guidance](/articles/google-ai-search-guidance-december-2026/).

## What does the generativeAi scope return?

When you set `scope` to `generativeAi`, the API returns:

- **Clicks, impressions and CTR** from generative AI features: AI Overviews and AI Mode in Search, plus generative AI features in Discover.
- Three search types: **Web text-based**, **Web multimodal** and **Discover**.
- Data from **May 18, 2026** onward.

Google says the numbers match the generative AI reports in the Search Console interface. If a site had no generative AI impressions in the period you request, the API returns no rows rather than zeros.

A request looks like an ordinary Search Analytics query with one extra field:

```json
{
  "startDate": "2026-11-01",
  "endDate": "2026-11-30",
  "type": "web",
  "scope": "generativeAi",
  "dimensions": ["page"],
  "rowLimit": 10
}
```

## What is missing?

Two things marketers will want are not there:

- **No query breakdown.** You can see which pages earn AI clicks, not which searches triggered them.
- **No average position.** There is no "rank" inside an AI Overview.

So the data answers "which of my pages get value from AI search?" but not "which keywords should I target for it?". For that you still need the regular Search Analytics data and your own judgement about which questions each page answers.

## What changed for social and video accounts?

Search Console introduced **platform properties** in July 2026, letting you verify a YouTube, Instagram, TikTok or X account. From December 9:

- They work with the **Sites API** and **Search Analytics API**. You pass the `siteUrl` the Sites API gives you (it starts with `sc-creator-profile:`) into `searchanalytics.query`.
- `sites.list` and `sites.get` include a `platformProperty` object with the `platform` and, where available, the `handle`.
- Search, Discover, News and the new generative AI data are available for them.
- History starts from the date you verified the property.
- You **cannot add or delete** platform properties through the API; that stays in the interface.

They are also included in the **bulk data export to BigQuery**.

## Why should a small business care?

Most small businesses will never call an API directly. They will see this data through the tools they already use. Reporting tools that read from Search Console can now show AI Overviews and AI Mode traffic next to normal search traffic, without anyone copying numbers out of the interface by hand.

The practical value is a monthly view of three questions:

1. **Which pages earn AI impressions?** These are pages Google trusts enough to cite.
2. **Which of those get clicks?** A page with many AI impressions but almost no clicks may answer the question so fully in the snippet that nobody needs to visit. Consider adding a reason to click, such as a tool, checklist download or worked example.
3. **Is it growing?** With data back to May 2026, you can compare month on month.

## How do you start?

- **If you use Looker Studio or another dashboard**, check whether your connector has added the scope. If not, use the Search Console interface report until it does.
- **If you or your developer use the API**, add `"scope": "generativeAi"` to your existing page-level queries and store the results alongside your normal data.
- **Verify your social accounts** as platform properties in the Search Console interface so their data starts accumulating now. History only begins from verification.

## The bottom line

Google has moved AI search from "you cannot measure it" to "you can measure it by page". It is not keyword-level data, but it is enough to see which content earns a place in AI answers and to report that alongside your normal SEO numbers.

Need a dashboard that shows AI search traffic next to your leads? [Trend Walkers](https://trendwalkers.in/) sets these up for small businesses.
