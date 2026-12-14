---
title: "UTM Parameters Explained: How to Tag Links So GA4 Shows Where Customers Come From"
description: "What UTM parameters are, the five you need (utm_source, utm_medium, utm_campaign, utm_content, utm_term), naming rules that keep GA4 reports clean, ready-made examples for Instagram, email, QR codes and partners, and the mistakes that split your data."
excerpt: "Without UTM tags, traffic from your Instagram bio, newsletter and printed QR codes all blurs into 'direct' or 'referral'. Five small tags fix that."
seoTitle: "UTM Parameters Guide: Tag Links for GA4 (With Examples)"
seoDescription: "How to use UTM parameters: utm_source, utm_medium, utm_campaign, utm_content and utm_term, with naming rules, real examples and the mistakes that break GA4 reports."
author: ads-desk
category: analytics
tags: ["utm", "ga4", "campaign-tracking", "attribution", "google-analytics"]
type: guide
publishDate: 2026-12-14
heroAlt: "UTM parameters guide for GA4"
faq:
  - question: "Which UTM parameters are required?"
    answer: "Google Analytics needs utm_source, utm_medium and utm_campaign for reliable reporting. utm_content and utm_term are optional and used to tell apart ads, links or keywords within the same campaign."
  - question: "Are UTM parameters case sensitive?"
    answer: "Yes. GA4 treats Instagram and instagram as two different sources. Use lowercase for every value to keep reports clean."
  - question: "Should I add UTM tags to internal links on my own website?"
    answer: "No. Tagging internal links starts a new session attribution and overwrites the real source of the visit, so the original channel loses credit. Only tag links that point to your site from somewhere else."
  - question: "Do I need UTM tags on Google Ads links?"
    answer: "Usually not. If Google Ads auto-tagging is on and your Ads account is linked to GA4, the gclid parameter already tells GA4 the traffic came from Google Ads with campaign details."
---

**Quick answer:** UTM parameters are tags you add to the end of a link so Google Analytics knows exactly where a visitor came from. Always use **`utm_source`** (who sent them, e.g. `instagram`), **`utm_medium`** (the type of channel, e.g. `social` or `email`) and **`utm_campaign`** (which campaign, e.g. `diwali_sale`). Add **`utm_content`** to tell apart two links in the same campaign. Use **lowercase** everywhere, and **never tag links between pages of your own site**.

![In this article: What UTM tags are; The five parameters; Naming rules; Ready-made examples; Common mistakes](/images/articles/utm-parameters-guide-outline.webp)

## What problem do UTM tags solve?

GA4 works out where visits come from using the referring website. That works for Google search and most websites, but it fails for:

- **Links in email newsletters**, which often show up as direct or as the email provider.
- **Instagram bio and story links**, which can appear under several different referrers.
- **QR codes** on flyers, packaging and posters, which arrive as direct.
- **Links in PDFs, apps and messages**, which usually carry no referrer at all.

So your best campaign may look like "direct" traffic and get no credit. UTM tags label the link itself, so GA4 does not have to guess.

## The five parameters

Google's Analytics documentation on [collecting campaign data with custom URLs](https://support.google.com/analytics/answer/10917952) lists these as the core parameters:

| Parameter | What it answers | Example |
|---|---|---|
| `utm_source` | Which site, platform or partner sent the visitor? | `instagram`, `newsletter`, `partner_blog` |
| `utm_medium` | What type of channel? | `social`, `email`, `qr`, `referral`, `cpc` |
| `utm_campaign` | Which campaign or promotion? | `diwali_sale_2026`, `spring_launch` |
| `utm_content` | Which link, ad or creative within the campaign? | `bio_link`, `story_swipe`, `header_button` |
| `utm_term` | Which paid keyword? | `dental_implants_cost` |

A tagged link looks like this:

```
https://yourbrand.com/offer?utm_source=instagram&utm_medium=social&utm_campaign=diwali_sale_2026&utm_content=bio_link
```

## Naming rules that keep reports clean

1. **Lowercase everything.** GA4 is case sensitive, so `Instagram` and `instagram` become two separate rows.
2. **Use underscores, not spaces.** Spaces become `%20` and are easy to mistype.
3. **Be consistent with medium.** GA4 sorts traffic into default channel groups (Organic Social, Email, Referral and so on) partly from the medium value. Stick to standard values such as `social`, `email`, `cpc`, `referral`, `display` and `affiliate` so your visits land in the right group.
4. **Write it down.** Keep a simple spreadsheet of every tagged link with its source, medium, campaign and where it was used.
5. **Shorten long links** for print and social with a link shortener or QR generator, but tag the full URL first.

## Ready-made examples

**Instagram bio link**
`?utm_source=instagram&utm_medium=social&utm_campaign=evergreen&utm_content=bio_link`

**Newsletter button**
`?utm_source=newsletter&utm_medium=email&utm_campaign=dec_2026_issue&utm_content=main_button`

**QR code on a flyer**
`?utm_source=flyer&utm_medium=qr&utm_campaign=sector17_launch`

**Guest post on a partner's blog**
`?utm_source=partner_name&utm_medium=referral&utm_campaign=guest_post`

**Facebook or Instagram paid ad**
`?utm_source=facebook&utm_medium=cpc&utm_campaign=lead_gen_dec&utm_content=video_ad_1`

## Where do you see the results?

In GA4, go to **Reports > Acquisition > Traffic acquisition** and change the primary dimension to **Session source / medium** or **Session campaign**. Add your key events as a column (see our guide to [setting up key events in GA4](/articles/ga4-key-events-setup-small-business/)) and you can see which tagged link actually produced leads, not just clicks.

## Common mistakes

- **Tagging internal links.** A UTM link from your homepage banner to your offer page overwrites where the visitor originally came from. Never tag links within your own site.
- **Tagging Google Ads links by hand** when auto-tagging is on. The `gclid` auto-tag already carries campaign data; manual tags can conflict with it.
- **Inconsistent spelling.** `fb`, `facebook` and `Facebook` split one source into three.
- **Forgetting the medium.** A link with only `utm_source` ends up in an unassigned channel.
- **Putting personal data in UTMs.** Never include an email address or phone number in a URL.

## The bottom line

UTM tags take seconds to add and turn "we think Instagram works" into a number. Tag every link you control that lives outside your website, keep the names lowercase and consistent, and check the Traffic acquisition report once a month.

Want a tracking plan that ties every campaign to leads? [Trend Walkers](https://trendwalkers.in/) builds them for small businesses.
