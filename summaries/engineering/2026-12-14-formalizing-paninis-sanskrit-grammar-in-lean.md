---
title: "Formalizing Pāṇini’s Sanskrit Grammar in Lean"
url: "https://paninilean.diffusionmam.workers.dev/"
date: "2026-12-14"
topic: "engineering"
tags:
  - "formal-methods"
  - "lean"
  - "computational-linguistics"
  - "sanskrit"
  - "proof-assistant"
provider: "gpt-6-luna"
---

# Formalizing Pāṇini’s Sanskrit Grammar in Lean

> A Lean formalization makes Sanskrit rule execution and derivation histories checkable while distinguishing replayed results from proved grammar claims.

## Summary

The project encodes the Aṣṭādhyāyī as executable, typed rules in Lean, with a pinned textual edition, scoped interpretations, a derivation engine, and recorded evidence for each step. It covers all 3,983 sūtras with rule modules or guarded rules and records 674,997 derivation histories, but only 52 histories have whole-derivation proofs; most are replayable without yet being proved correct or incorrect. Lean verifies that formalized rules and proof records are followed consistently, but cannot establish that the interpretation of a sūtra is historically or linguistically correct. The project also documents unresolved obligations and avoids collapsing its distinct levels of evidence into one completion score.

## Key Insights

- The formalization separates textual interpretation, semantic roles, rule permission, generation, and proof evidence so that success in one layer is not mistaken for proof of another.
- A derivation can replay to the expected word yet still be invalid; Lean checks whether every recorded step was licensed and can identify specific violations.
- The benchmark contains 674,997 histories, but only 52 are proved end to end, while 659,529 are currently only replayed.
- The checker establishes consistency with the encoded reading of the grammar, not that the reading itself is correct.

## Notable Opinions

- The authors argue that a formal grammar must specify rule eligibility and competition precisely because prose can leave conflicts unresolved.
- They reject a single completion percentage or treating differences from another engine as an accuracy score, since the project’s evidence measures distinct tasks.
- They emphasize that line counts, theorem counts, and successful execution measure effort or coverage, not how much of the grammar is right.

## Highlights

- “Lean can’t tell whether we read a sūtra correctly. It checks that a reading, once written down, is followed exactly.”
- Only 52 of 674,997 recorded derivations are proved whole; 15,416 are proved to fail a necessary condition.
- The formalization includes 148,588 lines of Lean, 7,468 theorem declarations, and no `sorry` gaps or project-declared axioms.

