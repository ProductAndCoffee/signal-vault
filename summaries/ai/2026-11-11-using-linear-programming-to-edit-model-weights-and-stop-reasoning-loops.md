---
title: "Using Linear Programming to Edit Model Weights and Stop Reasoning Loops"
url: "https://nathan.rs/posts/weight-space-lp/"
date: "2026-11-11"
topic: "ai"
tags:
  - "large-language-models"
  - "weight-editing"
  - "linear-programming"
  - "reasoning-loops"
  - "model-steering"
provider: "gpt-6-luna"
---

# Using Linear Programming to Edit Model Weights and Stop Reasoning Loops

> A sparse linear-programming edit reproduces an LLM weight edit that reduces reasoning loops, changing about eight times fewer weights.

## Summary

Nathan Barry analyzes an edit that helps Qwen3.5-0.8B escape repetitive reasoning loops by changing the direction of residual-stream contributions in two layers. The edit can be expressed as a sparse rank-1 weight change, and a linear program can select its affected weights and magnitudes in minutes rather than the hours Astra spent searching. Using Astra’s direction, the LP matches its benchmark results while changing roughly one-eighth as many weights; a constant steering vector also recovers much of the improvement. The results are promising but limited to one model and one behavior, and the best LP results still rely on Astra to identify layers and a useful direction.

## Key Insights

- The edit subtracts or reverses components of MLP output vectors aligned with a residual-stream direction associated with looping, improving math and instruction-following results.
- Because the edit’s effect on each token is linear in the selected weights, sparse selection and magnitude fitting can be framed as an L1-minimizing linear program.
- The LP matched Astra’s results using about 16,000 changed weights instead of roughly 130,000; a heuristic direction without an LLM achieved most, but not all, of the gains.
- A constant steering vector recovered nearly the same improvement, suggesting the successful edit mostly applies a uniform push rather than selectively affecting loop tokens.

## Notable Opinions

- Weight edits can remove an obstacle that conceals an existing capability, but they cannot create an ability the model does not have.
- The author argues that LP-based weight editing may generalize to other directionally steerable behaviors, such as refusal or sycophancy, but says this remains to be tested.

## Highlights

- The LP matched Astra’s benchmark performance while changing about eight times fewer weights.
- “Many sparse solutions work; what matters is the total push along u.”
- At the right strength, a steering vector recovered essentially the whole fix; weaker or stronger pushes brought back loops or disrupted reasoning.

