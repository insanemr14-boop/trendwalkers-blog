---
title: "Core Web Vitals Explained for Marketers: LCP, INP and CLS Without the Jargon"
description: "What Google's Core Web Vitals measure, the good thresholds (LCP 2.5 seconds, INP 200 milliseconds, CLS 0.1 at the 75th percentile), how to check your site in Search Console and PageSpeed Insights, and which fixes a marketer can ask for."
excerpt: "Core Web Vitals are three numbers about how fast and stable your pages feel. Here is what each one means, what counts as good, and what to ask your developer to fix first."
seoTitle: "Core Web Vitals for Marketers: LCP, INP, CLS Explained"
seoDescription: "Core Web Vitals in plain English: good thresholds are LCP 2.5s, INP 200ms and CLS 0.1 at the 75th percentile. How to check them and the fixes that matter most."
author: search-desk
category: seo
tags: ["core-web-vitals", "page-speed", "technical-seo", "lcp", "inp", "cls"]
type: guide
publishDate: 2026-12-14
heroAlt: "Core Web Vitals explained for marketers"
faq:
  - question: "What are good Core Web Vitals scores?"
    answer: "Google's thresholds for good are Largest Contentful Paint of 2.5 seconds or less, Interaction to Next Paint of 200 milliseconds or less and Cumulative Layout Shift of 0.1 or less, measured at the 75th percentile of real visits on mobile and desktop separately."
  - question: "Do Core Web Vitals affect Google rankings?"
    answer: "Google says Core Web Vitals are used by its ranking systems as part of page experience, but that relevance and helpful content matter more. Good scores will not rescue weak content, but poor scores can hold back a page competing with similar ones."
  - question: "Why is my PageSpeed score different from Search Console?"
    answer: "PageSpeed Insights shows a lab test from one simulated load plus field data from real Chrome users when available. Search Console only uses field data. The field data is what Google uses, so trust it over the lab score."
  - question: "What replaced First Input Delay?"
    answer: "Interaction to Next Paint (INP) replaced First Input Delay as a Core Web Vital in March 2024. INP measures how quickly the page responds to all clicks, taps and key presses during a visit, not just the first one."
---

**Quick answer:** Core Web Vitals are three measurements of real visitors' experience. **LCP** (how fast the main content appears) should be **2.5 seconds or less**. **INP** (how quickly the page reacts to taps and clicks) should be **200 milliseconds or less**. **CLS** (how much the layout jumps) should be **0.1 or less**. A page passes when **75% of real visits** meet all three. Check them in **Search Console**, not just a speed-test score.

![In this article: What the three metrics mean; The good thresholds; Where to check them; The fixes that matter; What to ask your developer](/images/articles/core-web-vitals-explained-for-marketers-outline.webp)

## What are Core Web Vitals?

Core Web Vitals are a set of metrics Google uses to describe how a page feels to use. They are defined on Google's [web.dev Web Vitals page](https://web.dev/articles/vitals) and used in Search as part of page experience, as described in Google's [Core Web Vitals documentation for Search](https://developers.google.com/search/docs/appearance/core-web-vitals).

There are three:

| Metric | What it measures | Good | Poor |
|---|---|---|---|
| **LCP**: Largest Contentful Paint | Time until the biggest image or text block is visible | 2.5 s or less | Over 4 s |
| **INP**: Interaction to Next Paint | Delay between a tap or click and the page visibly responding | 200 ms or less | Over 500 ms |
| **CLS**: Cumulative Layout Shift | How much content moves around unexpectedly while loading | 0.1 or less | Over 0.25 |

Anything between good and poor is "needs improvement".

## Why the 75th percentile matters

Google does not judge your page on one fast test from your office broadband. It uses data from real Chrome users and looks at the **75th percentile**: three out of four visits must meet the good threshold. A page that is fast on your laptop but slow on a mid-range phone on mobile data will fail.

Mobile and desktop are measured separately. For most small businesses, **mobile is the one that fails**, because most visitors are on phones.

## Do Core Web Vitals affect rankings?

Yes, but modestly. Google's documentation says it recommends good Core Web Vitals and that its ranking systems use them, while stressing that great content still matters more. Think of it this way: a slow page with the best answer can still rank, but among several similar pages, the one that loads fast and does not jump around has an edge.

The bigger reason to care is conversions. A contact form that shifts as an image loads, or a "Book now" button that takes a second to respond, loses enquiries whatever your ranking.

## Where do you check your scores?

1. **Search Console, Core Web Vitals report.** Shows which URL groups are good, need improvement or poor on mobile and desktop, based on real visits. This is the report to watch.
2. **PageSpeed Insights** ([pagespeed.web.dev](https://pagespeed.web.dev/)). Paste a URL. The top section, "Discover what your real users are experiencing", is field data. The score out of 100 below it is a lab simulation, useful for debugging but not what Google ranks on.
3. **Chrome DevTools, Lighthouse.** For your developer, to test fixes before they go live.

If your site is small or new, there may not be enough real-user data, and Search Console will say so. In that case, use PageSpeed Insights lab results as a guide.

## What usually causes a poor LCP?

LCP is most often a large hero image or slider at the top of the page.

- **Oversized images.** A 3 MB photo straight from a camera. Ask for images to be resized and served as WebP or AVIF.
- **Lazy-loading the hero.** Lazy loading is good for images further down, but the main image above the fold should load immediately.
- **Slow hosting or no caching.** Shared hosting under heavy load adds seconds before anything starts. A CDN such as Cloudflare in front of the site often helps.
- **Sliders and carousels** that load several large images and scripts before the first one appears.

## What usually causes a poor INP?

INP problems come from too much JavaScript running when someone taps.

- **Heavy page builders and plugins**, especially on WordPress, that load scripts on every page.
- **Chat widgets, pop-ups and multiple tracking tags** all competing on the main thread.
- **Third-party embeds** such as review carousels and social feeds.

The marketer's fix is often to audit what is installed: every widget and tag should earn its place.

## What usually causes a poor CLS?

- **Images without width and height set**, so the page reflows when they load.
- **Cookie banners, promo bars and ads** that push content down after it appears.
- **Web fonts** that swap and change text size.

## What should you ask your developer for?

Use this list in order. The first items are usually the cheapest wins.

1. Compress and resize all images; serve WebP or AVIF.
2. Do not lazy-load the main above-the-fold image; preload it.
3. Set width and height on every image and embed.
4. Remove unused plugins, widgets and tracking tags.
5. Load chat and review widgets only after the page is usable.
6. Put a CDN and page caching in front of the site.
7. Reserve space for banners and ads so they do not push content.

## The bottom line

Core Web Vitals are not a mystery score. They are three plain questions: does the main content appear quickly, does the page react when I tap, and does it stop moving around. Fix those on mobile and you help both rankings and the number of visitors who actually contact you.

If your Search Console report shows poor URLs and you need someone to fix them, [Trend Walkers](https://trendwalkers.in/) handles technical SEO for small business sites.
