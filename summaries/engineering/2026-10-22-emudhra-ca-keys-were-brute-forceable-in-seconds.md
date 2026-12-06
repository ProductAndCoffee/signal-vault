---
title: "eMudhra CA Keys Were Brute-Forceable in Seconds"
url: "https://scotthelme.co.uk/eight-bits-of-trust-emudhras-ca-keys-cracked-in-milliseconds/"
date: "2026-10-22"
topic: "engineering"
tags:
  - "cybersecurity"
  - "certificate-authorities"
  - "tls"
  - "private-keys"
  - "software-supply-chain"
provider: "gpt-6-luna"
---

# eMudhra CA Keys Were Brute-Forceable in Seconds

> Eight eMudhra CA keys contained only one byte of randomness, exposing non-browser clients that do not check revocation or Certificate Transparency.

## Summary

Eight eMudhra intermediate CA certificates, covering TLS and code signing, used P-384 public keys derived from private values of just one byte, making each key recoverable in at most 255 attempts. The certificates were revoked and major browsers blocked them, but many other clients do not check revocation or Certificate Transparency, so they may continue trusting forged certificates until their CA bundles are updated. The author says the likely cause was a ceremony-script bug that created weak keys, followed by human error that selected them for certificate requests, and recommends updating CA bundles and rebuilding affected systems.

## Key Insights

- The certificates appeared structurally valid; their flaw was that the private keys were tiny numbers rather than random 384-bit values.
- Browser protections do not cover the broader ecosystem of command-line tools, runtimes, CI systems, servers, and embedded devices, many of which may not receive revocation updates.
- Revocation only helps clients that check it, while Certificate Transparency is not universally enforced and detects mis-issuance rather than preventing it.
- Affected software should update its trust store or CA bundle; devices with frozen firmware may remain vulnerable until the certificates expire in 2039.

## Notable Opinions

- The author argues that the incident cannot be fully contained because anyone could have recovered the keys from public certificates during the 17-month exposure window.
- The author believes security discussions often overlook how many non-browser clients rely on TLS without browser-style revocation and transparency protections.

## Highlights

- “A single byte has 256 possible values,” so recovering each private key required at most 255 steps.
- “The only way to find out is to try”: the certificates looked valid despite their catastrophically weak keys.
- “Eight bits” stood between a huge range of non-browser software and forged certificates for trusted sites.

