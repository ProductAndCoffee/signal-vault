---
title: "Building Prompt Evals for Model and Prompt Selection"
url: "https://academy.claude.com/courses/introduction-to-evals"
date: "2026-11-17"
topic: "ai"
tags:
  - "prompt-evaluation"
  - "claude-api"
  - "model-selection"
  - "continuous-evaluation"
provider: "gpt-6-luna"
---

# Building Prompt Evals for Model and Prompt Selection

> Learn to test a working prompt on real cases, compare models with evidence, and keep evaluating after launch.

## Summary

This course teaches developers to build and run an evaluation for a single-call Claude Messages API prompt using their own inputs and expected answers. Through four lessons featuring a fictional engineering consultancy, learners see how evals are implemented in code, prompts, and workflows, then build one themselves to guide model and prompt choices and monitor performance after launch. The course assumes basic Messages API familiarity and, for its production lesson, knowledge of pull requests and CI; it does not cover agents or latency measurement.

## Key Insights

- Published model comparisons cannot tell you how a model will perform on your specific prompt and cases; an eval provides evidence from your own tests.
- A useful eval requires real inputs and expected answers, plus a Claude Console account and API key.
- Evaluations can support both initial model and prompt selection and ongoing checks after deployment.

## Notable Opinions

- The course presents testing on your own cases as a better basis for decisions than relying on published model comparisons.
- It prioritizes practical, code-level examples over downloadable scripts.

## Highlights

- “An eval is a test on your own cases that gives you a number to decide from.”
- The lessons include a GitHub Actions workflow for evaluating prompts in production.
- The course focuses on single-call Messages API prompts and explicitly excludes agent evaluation and latency measurement.

