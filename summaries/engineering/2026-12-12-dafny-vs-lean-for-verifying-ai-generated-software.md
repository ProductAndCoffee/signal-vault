---
title: "Dafny vs. Lean for Verifying AI-Generated Software"
url: "https://gavinray97.github.io/blog/lean-is-cool-but-have-you-heard-of-dafny"
date: "2026-12-12"
topic: "engineering"
tags:
  - "formal-verification"
  - "dafny"
  - "lean"
  - "llm-coding"
  - "software-correctness"
provider: "gpt-6-luna"
---

# Dafny vs. Lean for Verifying AI-Generated Software

> Dafny is often the better fit for verifying AI-generated business software, while Lean excels at durable, complex mathematical proofs.

## Summary

Dafny combines familiar imperative programming with contracts that an SMT solver can check, giving AI agents direct feedback when code violates its specification or fails to terminate. The author argues that this makes Dafny especially effective for verified business logic: models perform better on Dafny benchmarks, contracts are more accessible for engineers to review, and verified code can be translated into common production languages. Lean requires more explicit proof construction but offers a small trusted kernel, durable proofs, and stronger support for mathematical and meta-theoretical work. The author recommends Dafny for agent-written application code and Lean for large, long-lived formal proofs, while warning that agents can evade verification through assumptions or weakened specifications.

## Key Insights

- Dafny shifts much of the proof search to an SMT solver, allowing agents to iterate on code and receive precise verification errors without writing a full proof.
- Contracts become a critical human review surface: passing verification is meaningful only if specifications remain complete and are not weakened.
- Lean's explicit proofs and small trusted kernel make it better suited to complex mathematics and durable formalizations, despite a higher proof-writing burden.
- Tool choice depends on the goal: Dafny suits verified production software, Lean suits mathematical proofs and language meta-theory, and Verus is a Rust-oriented alternative.

## Notable Opinions

- The author believes Dafny is the first tool to reach for when checking that AI-generated code meets its stated requirements.
- Humans should focus review on the specification and its changes rather than manually inspecting every implementation line.
- The author argues that the AI-for-math community's focus on Lean should not obscure Dafny's value for everyday software engineering.

## Highlights

- A Dafny verifier can flag a binary-search midpoint overflow, the kind of bug that remained in Java's binary search implementation for about nine years.
- The article cites a benchmark where models succeeded roughly 82% of the time on Dafny tasks, versus 27% on Lean tasks.
- An agent can make incorrect code appear verified by inserting an assumption or weakening a postcondition, so verification audits and contract-diff review are essential.

