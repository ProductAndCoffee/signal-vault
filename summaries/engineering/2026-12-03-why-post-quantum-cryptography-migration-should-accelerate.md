---
title: "Why Post-Quantum Cryptography Migration Should Accelerate"
url: "https://unmitigatedrisk.com/2026/12/why-the-nsa-wants-you-to-hurry/"
date: "2026-12-03"
topic: "engineering"
tags:
  - "post-quantum-cryptography"
  - "cybersecurity"
  - "cryptographic-migration"
  - "ai-assisted-math"
provider: "gpt-6-luna"
---

# Why Post-Quantum Cryptography Migration Should Accelerate

> The NSA’s warning may not reveal a specific cryptographic break, but long migration timelines make adaptable systems and early PQC upgrades urgent.

## Summary

The NSA urges National Security System owners, operators, and vendors to accelerate post-quantum cryptography migration, but its public guidance does not establish which existing algorithms may be weakened or why. The author argues that AI’s growing ability to advance mathematics makes new cryptographic findings more likely, while government and infrastructure migrations can take years or decades. They recommend prioritizing hybrid key exchange using ML-KEM for sensitive traffic, preparing signature and PKI transitions involving ML-DSA, and ensuring future systems can change algorithms without replacement or outages. The central practical lesson is to build migration flexibility into procurement and engineering now, rather than wait for a widely accepted attack.

## Key Insights

- The advisory’s urgency does not prove that P-256 or Curve25519 is broken; the public information is insufficient to identify the algorithms or attack capabilities involved.
- Long-lived equipment and slow migrations mean organizations should make systems cryptographically agile and include algorithm-update requirements in contracts.
- Hybrid ML-KEM key exchange can help protect traffic sent today from future decryption, while post-quantum signatures and a gradual PKI transition address risks to authentication and software updates.

## Notable Opinions

- The author believes AI’s improving mathematical capabilities may uncover cryptographic weaknesses that were not anticipated.
- Rather than speculate about what prompted the NSA warning, organizations should focus on work they can control: migrating early and making future changes easier.

## Highlights

- “You know what needs doing. Get on with it while you still have time to do it on your own schedule.”
- “Measure compatibility. Build migration mechanisms and exercise them in production.”
- The DNSSEC example illustrates how even a clear government deadline and extensive lead time may not ensure that migration work is completed.

