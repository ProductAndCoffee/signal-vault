---
title: "Passkeys, Remote Attestation, and User Control"
url: "https://nonfunctional.substack.com/p/passkeys-are-a-trap-do-not-use-them"
date: "2026-10-12"
topic: "engineering"
tags:
  - "passkeys"
  - "cybersecurity"
  - "privacy"
  - "remote-attestation"
  - "digital-rights"
provider: "gpt-6-luna"
---

# Passkeys, Remote Attestation, and User Control

> Passkeys can improve security, but the author warns that remote attestation could let services restrict which devices and software users may use.

## Summary

The article argues that “passkeys” cover a wide range of credential designs, from portable software-based keys to hardware-backed, non-copyable credentials, and users may not know which properties they are choosing. Its central concern is remote attestation: websites can potentially verify that a passkey is managed by approved software on an approved operating system, then reject other configurations, reducing users’ freedom to choose devices and software. The author acknowledges that passkeys offer important security advantages, including resistance to phishing, but argues that the FIDO Alliance’s standards and confusing terminology leave users with too little control. As alternatives, the article recommends TOTP for stronger security than passwords and physical security keys for passkey-like security without attestation extending to the user’s whole device.

## Key Insights

- Passkeys are not one uniform type of credential; they can differ in copyability, transferability, hardware backing, user verification, and attestation.
- Remote attestation can let a website verify a user’s device and software configuration, potentially excluding custom operating systems or unapproved passkey managers.
- Passkeys generally provide stronger phishing resistance than TOTP, while TOTP remains an open, flexible alternative to passwords.
- The author sees physical security keys as a way to gain passkey security while limiting the effects of attestation on the rest of a device.

## Notable Opinions

- The author believes the FIDO Alliance’s mixed interests and lack of consumer advocacy representation leave user interests underprotected.
- The author argues that widespread adoption of attested passkeys could enable corporate or government restrictions on software and online activity, even if those outcomes are not inevitable.
- The author favors clearly defined authentication standards that preserve users’ ability to choose their software and devices.

## Highlights

- “Passkeys are not designed to prioritize your interests.”
- The key distinction is not simply passkeys versus passwords, but which passkey features a service requires.
- The author’s recommended options are TOTP for flexible account security and physical security keys for passkey-level phishing resistance without device-wide attestation.

