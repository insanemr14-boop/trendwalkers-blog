---
title: "Gmail Bulk Sender Rules Explained: SPF, DKIM, DMARC, Unsubscribe and Spam Rate"
description: "Gmail's sender requirements for anyone emailing close to 5,000 or more personal Gmail addresses a day: SPF, DKIM and DMARC, aligned From domain, one-click unsubscribe, honouring unsubscribes within 48 hours and a spam rate kept under 0.3%. A plain-English checklist for small businesses."
excerpt: "If your newsletter or offer emails are landing in spam, the cause is often a missing DNS record or an unsubscribe header, not your copy. Here is what Gmail requires and how to check each item."
seoTitle: "Gmail Bulk Sender Requirements: Small Business Checklist"
seoDescription: "Gmail bulk sender rules in plain English: SPF, DKIM, DMARC, aligned From domain, one-click unsubscribe, 48-hour unsubscribe handling and a spam rate under 0.3%."
author: editorial-team
category: email-marketing
tags: ["email-deliverability", "gmail", "dmarc", "spf", "dkim", "newsletter"]
type: guide
publishDate: 2026-12-14
editorsPick: true
heroAlt: "Gmail bulk sender rules for email marketing"
faq:
  - question: "Who counts as a bulk sender for Gmail?"
    answer: "Gmail's FAQ defines a bulk sender as one that sends close to 5,000 or more messages to personal Gmail accounts in a 24-hour period. Messages from the same primary domain are counted together."
  - question: "What spam rate does Gmail allow?"
    answer: "Gmail recommends keeping your user-reported spam rate below 0.1% and never letting it reach 0.3% or higher. Above 0.3%, bulk senders lose eligibility for delivery mitigation."
  - question: "Does my DMARC policy have to be reject?"
    answer: "No. Gmail requires bulk senders to publish a DMARC record, but the policy can be set to none."
  - question: "Is an unsubscribe link in the footer enough?"
    answer: "Not for bulk marketing mail. Gmail requires one-click unsubscribe using the List-Unsubscribe and List-Unsubscribe-Post headers described in RFC 8058, with an HTTPS URL. A body link alone does not meet the requirement, though you should still include one."
---

**Quick answer:** If you send **close to 5,000 or more emails a day to personal Gmail addresses**, Gmail requires **SPF, DKIM and DMARC** on your domain, a **From address aligned** with SPF or DKIM, **one-click unsubscribe headers** on marketing mail, unsubscribes **honoured within 48 hours**, and a **spam rate below 0.3%** (ideally under 0.1%). Smaller senders still need SPF or DKIM. Most deliverability problems come from one of these being missing.

![In this article: Who the rules apply to; Authentication records; One-click unsubscribe; Spam rate limits; How to check your setup](/images/articles/gmail-bulk-sender-rules-email-marketing-outline.webp)

## Who do the Gmail rules apply to?

Gmail's [email sender guidelines](https://support.google.com/mail/answer/81126) apply to everyone who sends to Gmail, with extra requirements for **bulk senders**. The [sender guidelines FAQ](https://support.google.com/mail/answer/14229414) defines a bulk sender as one that sends **close to 5,000 messages or more to personal Gmail accounts in 24 hours**. Mail from the same primary domain is added together, so your newsletter tool, CRM and shop platform all count toward one total if they send as `yourbrand.com`.

Even if you are below that level today, set everything up now. A single sale announcement can push you over, and the setup takes under an hour.

The FAQ also says Gmail is **ramping up enforcement on non-compliant traffic from November 2025**, so mail that slipped through before may now be rejected or sent to spam.

## What are SPF, DKIM and DMARC in plain English?

These are three DNS records that prove an email really came from you.

- **SPF** (Sender Policy Framework) is a list of the services allowed to send email for your domain, such as Google Workspace, Zoho or Mailchimp.
- **DKIM** (DomainKeys Identified Mail) adds a digital signature to each email that the receiving server checks against a public key in your DNS.
- **DMARC** (Domain-based Message Authentication, Reporting and Conformance) tells receivers what to do when SPF or DKIM fail, and where to send reports.

Bulk senders must have **all three**. Gmail's FAQ confirms the DMARC policy **can be `p=none`**, which means "report only". That is the safe starting point: it meets the requirement without risking your own mail being blocked while you find every service that sends for you.

A minimal DMARC record looks like this, added as a TXT record at `_dmarc.yourdomain.com`:

```
v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com
```

## What does "aligned From domain" mean?

The domain in your visible **From** address must match the domain that passed SPF or DKIM. If you send as `hello@yourbrand.com` but your email tool signs with its own domain, you are not aligned. The fix is almost always in your email platform's settings: look for "authenticate your domain" or "custom sending domain" and add the DKIM records it gives you.

Gmail notes alignment is not required for forwarded mail or mailing lists, but your own campaigns must be aligned.

## What is one-click unsubscribe?

For marketing and promotional mail, Gmail requires the **List-Unsubscribe** header with an HTTPS link, plus **List-Unsubscribe-Post**, as described in RFC 8058. This is what makes Gmail show its own "Unsubscribe" button next to your sender name.

According to Gmail's FAQ, a `mailto:` link or a link only in the email body does **not** meet the requirement. Transactional mail such as order confirmations and password resets is exempt.

Every mainstream newsletter tool (Mailchimp, Brevo, Zoho Campaigns, MailerLite and similar) adds these headers automatically once your domain is authenticated. If you send marketing mail from your own server or a plugin, check this yourself.

Gmail also expects unsubscribe requests to be **processed within 48 hours**. If a person who unsubscribed keeps getting mail, they mark it as spam, and that feeds straight into the next requirement.

## How low does the spam rate need to be?

Your spam rate is the share of delivered mail that Gmail users mark as spam. Gmail's guidance:

| Spam rate | What it means |
|---|---|
| Below 0.1% | Recommended target |
| 0.1% to 0.3% | Risky, fix the cause now |
| 0.3% or higher | Bulk senders lose eligibility for mitigation |

To put 0.3% in perspective: on a campaign delivered to 10,000 Gmail users, 30 spam reports is the limit.

The usual causes of a high spam rate are mailing people who never asked to hear from you, a long gap between signup and first email, and making unsubscribing hard.

## How do you check your setup?

1. **Send a test email to a Gmail address**, open it, click the three dots and choose **Show original**. Look for `SPF: PASS`, `DKIM: PASS` and `DMARC: PASS`.
2. **Check the unsubscribe button.** In Gmail, a compliant marketing email shows an "Unsubscribe" link next to the sender name.
3. **Set up Google Postmaster Tools** for your domain. Its [compliance dashboard](https://support.google.com/mail/answer/14668346) shows whether you meet the DMARC, one-click unsubscribe and unsubscribe-handling requirements, and shows your spam rate once you send enough volume.
4. **Review your list.** Remove addresses that have not opened in a long time and anyone added without consent.

## A small-business checklist

- [ ] SPF record lists every service that sends as your domain
- [ ] DKIM set up in each sending service
- [ ] DMARC record published (start with `p=none`)
- [ ] From address uses your own domain and is aligned
- [ ] One-click unsubscribe headers present on marketing mail
- [ ] Unsubscribes processed within 48 hours
- [ ] Postmaster Tools set up and checked monthly
- [ ] Spam rate kept below 0.1%

## The bottom line

Gmail's rules are not designed to stop small businesses emailing their customers. They stop senders who cannot prove who they are or who ignore people asking to stop. Authenticate your domain, let people leave with one click and only email people who asked, and Gmail treats you like any other legitimate sender.

If your emails are landing in spam and you cannot work out why, [Trend Walkers](https://trendwalkers.in/) can audit your email setup.
