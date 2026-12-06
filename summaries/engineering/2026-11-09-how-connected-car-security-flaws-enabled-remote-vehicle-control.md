---
title: "How Connected-Car Security Flaws Enabled Remote Vehicle Control"
url: "https://shubs.io/unlocking-any-car-from-x-brand-in-most-of-the-world/"
date: "2026-11-09"
topic: "engineering"
tags:
  - "connected-cars"
  - "cybersecurity"
  - "identity-management"
  - "oauth"
  - "vulnerability-research"
provider: "gpt-6-luna"
---

# How Connected-Car Security Flaws Enabled Remote Vehicle Control

> Researchers chained exposed admin credentials, identity-system flaws, and an MFA bypass to remotely control connected cars.

## Summary

The author and Sam Curry investigated a major automaker’s connected-car platform, finding exposed administrative tools, sensitive account-data APIs, and hardcoded OpenIDM credentials in a JavaScript bundle. In the Australian environment, they combined these weaknesses with a WAF bypass and an authentication flow that allowed MFA to be skipped, enabling them to reset account passwords, mint app tokens, and issue remote vehicle commands. The researchers state they tested only vehicles they owned or had permission to access, and note that related research extended the impact to vehicles in the United States and Canada.

## Key Insights

- A chain of individually overlooked weaknesses—from exposed infrastructure and credentials to identity-management and MFA flaws—can have far greater impact than any single vulnerability.
- The researchers could link a vehicle’s number plate to its VIN, then to a subscriber account, and ultimately use a forged app session to send remote commands.
- The Australian environment was less hardened than other regional environments; separate research was needed to demonstrate comparable impact in the United States and Canada.

## Notable Opinions

- The author argues that sensitive administrative and identity-management systems should not be publicly exposed without a compelling reason and strong protections.
- The author views WAF rules as an incomplete safeguard when underlying systems and authentication flows remain vulnerable.

## Highlights

- The final attack chain began with a vehicle’s number plate and ended with remote vehicle commands.
- The researchers demonstrated that a connected-car account token could enable commands such as unlocking doors and starting the engine.
- The author describes the successful end-to-end test as feeling “magical,” while emphasizing that testing was limited to authorized vehicles.

