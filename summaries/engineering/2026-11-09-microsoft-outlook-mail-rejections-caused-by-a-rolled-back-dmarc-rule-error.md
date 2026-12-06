---
title: "Microsoft Outlook Mail Rejections Caused by a Rolled-Back DMARC Rule Error"
url: "https://mailroute.net/blog/outlook-rejecting-email-without-dmarc"
date: "2026-11-09"
topic: "engineering"
tags:
  - "email-authentication"
  - "dmarc"
  - "outlook"
  - "deliverability"
provider: "gpt-6-luna"
---

# Microsoft Outlook Mail Rejections Caused by a Rolled-Back DMARC Rule Error

> A Microsoft spam-rule error intermittently rejected some mail without DMARC from November 5–9, 2026; adding DMARC remains a sound practice.

## Summary

From November 5 to 9, 2026, Outlook.com, Hotmail, Live, and MSN intermittently rejected some messages from domains without DMARC records, including mail from small-volume senders. Microsoft later said a spam-enforcement update caused the issue and rolled it back, so the incident did not create a new DMARC requirement for small senders. During the incident, publishing a DNS TXT record with `v=DMARC1; p=none` could resolve the rejection, provided SPF or DKIM aligned with the sender's From domain; businesses should resend important messages that bounced. DMARC remains worthwhile for bulk-sender compliance and protection against domain spoofing.

## Key Insights

- The temporary rejection affected some ordinary, low-volume senders, despite Microsoft's published authentication requirements targeting domains sending more than 5,000 messages daily.
- Microsoft attributed the issue to a faulty spam-rule update and rolled it back, with the rejections ending at 11:02 UTC on November 9.
- A DMARC record alone only helps when SPF or DKIM passes in alignment with the From domain; `p=none` is a non-enforcing starting policy.
- Outlook.com did not retry refused messages, and intermittent failures made it easy for important undelivered mail to go unnoticed.

## Notable Opinions

- The article argues that intermittent, poorly communicated rejections were especially risky because senders could mistake them for transient glitches while recipients never knew a message was sent.
- Although the incident was a mistake rather than a new mandate, the author considers DMARC worth publishing for bulk-sender compliance and anti-spoofing protection.

## Highlights

- The reported bounce included: “550 5.7.1 Message rejected: Message lacks SPF/DKIM/DMARC Auth Records.”
- The article's recommended safe starting record is `v=DMARC1; p=none`.
- “Outlook.com doesn't retry a refused message, so anything important that bounced in those days needs sending again.”

