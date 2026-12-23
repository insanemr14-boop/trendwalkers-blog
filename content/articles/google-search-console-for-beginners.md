---
title: "Google Search Console for Beginners: A Small Business Guide"
description: "Google Search Console for beginners: how to set it up, verify your site, read the Performance report, check indexing, submit a sitemap and find quick SEO wins."
excerpt: "Search Console is free and shows exactly how Google sees your website. How to set it up, the four reports that matter most, and the monthly checks that find quick wins."
seoTitle: "Google Search Console for Beginners: Small Business Guide"
seoDescription: "Google Search Console for beginners: set it up, verify your site, read the Performance report, fix indexing, submit a sitemap and find quick SEO wins."
author: search-desk
category: seo
tags: ["google-search-console", "seo-basics", "small-business", "indexing", "analytics"]
type: guide
publishDate: 2026-12-23
heroAlt: "Google Search Console for beginners: a small business guide"
faq:
  - question: "Is Google Search Console free?"
    answer: "Yes. Google Search Console is a free service from Google for anyone who owns or manages a website. You only need a Google account and the ability to verify that you control the site."
  - question: "What is the difference between Search Console and Google Analytics?"
    answer: "Search Console shows how your site performs in Google Search before people arrive: searches, impressions, clicks and indexing problems. Google Analytics shows what visitors do on your site after they arrive, from every source."
  - question: "How long does Search Console take to show data?"
    answer: "Data usually starts appearing within a few days of verification. The Performance report covers up to 16 months of history once data has been collected."
  - question: "Do I need to submit a sitemap?"
    answer: "Google can find pages without one, but submitting a sitemap helps it discover your pages faster and lets you see how many were indexed. Most website platforms create a sitemap automatically."
  - question: "Why is my page not indexed?"
    answer: "Common reasons include the page being new, blocked by a noindex tag or robots.txt, being a duplicate of another page, or Google deciding it is not useful enough to index yet. The Page indexing report shows the reason for each page."
---

**Quick answer:** **Google Search Console** is a free tool that shows how Google sees your website: which searches show your pages, how many people click, which pages are indexed and what is broken. For **beginners**, the essentials are to verify your site, submit your sitemap, check the **Performance**, **Page indexing** and **Core Web Vitals** reports once a month, and use the **URL Inspection** tool whenever you publish or fix a page.

![In this article: What Search Console is; Setting it up; The Performance report; Page indexing; Sitemaps and URL inspection; Experience reports; A monthly routine](/images/articles/google-search-console-for-beginners-outline.webp)

## What is Google Search Console?

Search Console is Google's own window into your site's search presence. Unlike third-party SEO tools, which estimate, it reports Google's actual data: the queries that showed your pages, your impressions, clicks and average position, and any problems Google had crawling or indexing your pages.

It does not show what visitors do on your website; that is Google Analytics. Think of Search Console as everything that happens before the click and Analytics as everything after it. Google's [Search Console getting started guide](https://developers.google.com/search/docs/monitor-debug/search-console-start) gives an official overview for site owners.

## How do you set up Search Console?

1. Go to Search Console and sign in with a Google account the business controls, not a personal account of a freelancer or employee.
2. Choose a property type:
   - **Domain property:** covers every version of your site (http, https, www and subdomains). It needs DNS verification through your domain registrar.
   - **URL-prefix property:** covers one exact address, such as https://www.example.com. It offers more verification methods, including an HTML file or a tag in your site's header.
3. Verify ownership using the method shown. If your site runs on WordPress, Wix, Shopify or Squarespace, the platform or an SEO plugin usually makes this easy.
4. Add other team members under **Settings > Users and permissions**, giving full or restricted access as needed.

For most small businesses, a domain property is the best choice because it captures everything in one place.

## What does the Performance report tell you?

The Performance report is where you will spend most of your time. It shows four numbers for searches on Google:

| Metric | What it means | Why it matters |
| --- | --- | --- |
| Total clicks | How many times people clicked through to your site | The traffic Google actually sends you |
| Total impressions | How many times your pages appeared in results | Your visibility, even when people did not click |
| Average CTR | Clicks divided by impressions | How attractive your result looks |
| Average position | Your typical ranking for the queries shown | A rough guide to where you appear |

Below the chart, switch between **Queries**, **Pages**, **Countries** and **Devices** to see the detail. The report covers up to 16 months, so you can compare this month with the same month last year, which is useful for seasonal businesses. Google's [Performance report help page](https://support.google.com/webmasters/answer/7576553) explains exactly how each metric is calculated.

### Three quick wins to look for

- **Queries with many impressions but few clicks:** improve the page's title and description; our guide on [writing title tags and meta descriptions](/articles/how-to-write-title-tags-and-meta-descriptions/) explains how.
- **Queries where you rank around positions 8 to 20:** these pages are close to the first page and often improve with better content, internal links or a clearer focus.
- **Queries you did not expect:** they reveal what customers search for, which can inspire new service pages or blog posts; see our guide to [keyword research for small business](/articles/keyword-research-for-small-business/).

## How do you check whether your pages are indexed?

A page must be indexed to appear in search. The **Page indexing** report shows how many pages Google has indexed and lists the reasons others are not, such as:

- **Excluded by noindex tag:** a setting tells Google not to index the page. Fine for thank-you pages, a problem for service pages.
- **Duplicate without user-selected canonical:** Google sees the page as a copy of another one.
- **Crawled, currently not indexed:** Google looked at the page but chose not to index it yet, often because it is thin or very similar to other pages.
- **Not found (404):** the page no longer exists. Redirect it if it had links or traffic.

Do not panic about every excluded page; many sites have plenty that should not be indexed. Focus on your important pages: homepage, service pages, location pages and key articles.

## How do sitemaps and URL inspection help?

**Sitemaps.** A sitemap is a list of your pages for search engines. Most platforms generate one automatically, often at /sitemap.xml. Submit it under **Sitemaps** so Google discovers new pages faster and you can see how many were processed.

**URL Inspection.** Paste any address from your site into the search bar at the top of Search Console to see whether it is indexed, when Google last crawled it and whether it found problems. After publishing a new page or fixing an important one, use **Request indexing** to ask Google to crawl it. There is a daily limit, so save it for pages that matter.

## What do the experience reports show?

- **Core Web Vitals:** groups your pages into good, needs improvement or poor, based on real visitor data for loading, responsiveness and visual stability. Our guide to [Core Web Vitals for marketers](/articles/core-web-vitals-explained-for-marketers/) explains each metric.
- **HTTPS:** confirms your pages are served securely.
- **Enhancements:** if your site uses structured data such as FAQs, reviews or products, Search Console reports errors that may stop it showing in rich results.

These reports change slowly, so a monthly look is enough unless you are working on fixes.

## What about manual actions and security issues?

Under **Security & Manual actions**, Search Console tells you if Google has applied a manual penalty to your site, for example for spammy links, or if it detected hacking or malware. Most sites never see anything here. If something appears, fix it first, because it can remove pages from search entirely. Search Console also sends an email to verified owners when serious issues are found, so make sure the account email is one someone reads.

## A simple monthly Search Console routine

1. Open **Performance** and compare the last 28 days with the previous period and the same period last year.
2. Sort pages by impressions and note any important page whose clicks dropped.
3. Find two or three queries with high impressions and low click-through rate, and improve those titles and descriptions.
4. Check **Page indexing** for new problems with important pages.
5. Glance at **Core Web Vitals** and **Manual actions**.
6. Use **URL Inspection** on anything you published or changed this month.

That routine takes under an hour and catches most problems before they cost you customers. For tracking what visitors do once they arrive, pair it with Google Analytics; our guide to [GA4 key events for small business](/articles/ga4-key-events-setup-small-business/) shows how to measure enquiries.

## How can a local business use Search Console?

Local businesses can learn a lot by filtering the Performance report:

- **Filter queries containing your city or area name** to see how often people search for your services locally and which pages appear.
- **Filter queries containing "near me"** to see which services people look for close by.
- **Compare mobile and desktop** under Devices. Local searches are mostly mobile, so a page that performs well on desktop but poorly on mobile needs attention.
- **Check your service pages one by one** under Pages to see which services bring visibility and which barely appear.

Remember that clicks from the map results to your website are counted, but calls and direction requests made directly from your Google Business Profile are not. Those appear in the Business Profile performance report instead, so check both.

## Common beginner mistakes

- Verifying with a freelancer's account and losing access when they leave.
- Watching average position alone, which can drop when you start appearing for more searches.
- Requesting indexing for every page every day.
- Ignoring the Page indexing report until traffic falls.
- Treating every "excluded" page as an error.

## Our take

Search Console is the most useful free SEO tool a small business can have, because it is Google's own data about your site. Set it up properly once, check it monthly, and use what it shows you to improve the pages that are already close to bringing in customers.
