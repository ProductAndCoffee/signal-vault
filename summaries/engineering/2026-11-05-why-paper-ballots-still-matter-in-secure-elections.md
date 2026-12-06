---
title: "Why Paper Ballots Still Matter in Secure Elections"
url: "https://blog.trailofbits.com/2026/11/03/the-cryptography-behind-electronic-voting-and-why-paper-ballots-are-still-essential/"
date: "2026-11-05"
topic: "engineering"
tags:
  - "election-security"
  - "cryptography"
  - "paper-ballots"
  - "end-to-end-verifiability"
provider: "gpt-6-luna"
---

# Why Paper Ballots Still Matter in Secure Elections

> Cryptography can make election results more verifiable, but paper ballots remain essential safeguards for high-stakes public elections.

## Summary

Electronic voting must protect voter privacy, ballot integrity, one-person-one-vote, and confidence that results reflect voter intent—requirements that are difficult to meet when clients, servers, or supply chains may be compromised. Systems such as Helios and ElectionGuard use threshold encryption, homomorphic tallies, zero-knowledge proofs, ballot challenges, and public records to improve privacy and detect tampering, but these mechanisms have limitations and depend on voter participation and other safeguards. Helios is intended for low-coercion, lower-stakes elections, while ElectionGuard adds cryptographic verifiability to existing election infrastructure. The article argues that cryptography can strengthen paper-based elections, but cannot currently replace paper ballots as the independent evidence needed for security and audits in general elections.

## Key Insights

- Software independence requires that election outcome changes caused by software errors or attacks be detectable through evidence independent of the software, such as paper audit trails.
- Threshold encryption and homomorphic tallying can keep individual votes secret while allowing election officials to decrypt only the aggregate result.
- Ballot challenges and public election records can help voters detect altered, omitted, or misrecorded votes, but broad participation is needed and some attacks remain difficult to detect.
- End-to-end verifiability can supplement paper ballots by letting voters check ballot inclusion and anyone check that the tally follows from the published election record.

## Notable Opinions

- Internet voting should not be used in general elections because no known technology guarantees the secrecy, security, and verifiability of ballots transmitted online.
- Paper ballots are essential to the security and integrity of general elections for the foreseeable future; cryptography should improve their auditability rather than replace them.

## Highlights

- A system should be designed so that failures of its security controls are detectable, not merely so that the controls are robust.
- Helios targets low-stakes elections where coercion is not a concern; ElectionGuard is designed to add end-to-end verifiability to existing paper-based infrastructure.
- Cryptography can let voters verify that a representation of their vote was included in the election record while preserving ballot secrecy.

