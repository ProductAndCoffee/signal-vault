---
title: "What VP ≠ VNP Says About the Permanent and P vs. NP"
url: "https://www.friedgil.com/vpvnp"
date: "2026-11-26"
topic: "science"
tags:
  - "computational-complexity"
  - "p-vs-np"
  - "permanent"
  - "arithmetic-circuits"
provider: "gpt-6-luna"
---

# What VP ≠ VNP Says About the Permanent and P vs. NP

> An algebraic lower bound for the permanent is significant, but the author argues it does not directly resolve P vs. NP.

## Summary

The article contrasts determinants, which can be computed in polynomial time, with permanents, whose computation is closely connected to #P-complete counting problems. It explains that the reported VP ≠ VNP result rules out polynomial-size arithmetic circuits for the permanent, but does not by itself settle the Boolean P vs. NP question. The author frames a possible connection through whether a fast Boolean algorithm for the 0/1 permanent would make counting problems tractable, while noting that counting may be harder than decision problems; a correction says an earlier argument overlooked computational complexity.

## Key Insights

- Determinants have polynomial-time algorithms, whereas no polynomial-time method is known for computing permanents; the 0/1 permanent is #P-complete.
- VP ≠ VNP concerns arithmetic circuits and gives a lower bound for the permanent, rather than directly proving P ≠ NP.
- The author suggests that a fast Boolean algorithm for the 0/1 permanent would have major consequences for the relationship between counting and decision problems.

## Notable Opinions

- The author treats the new algebraic-complexity result as relevant to P vs. NP, but not as a direct resolution of it.
- The author sees the move from subexponential SAT to subexponential #SAT in recent work as some intuition that counting problems may not be dramatically harder.

## Highlights

- “Unlike determinants, there is no known way to compute permanents in polynomial time.”
- The central distinction is between arithmetic-circuit complexity and the Boolean computation involved in P vs. NP.

