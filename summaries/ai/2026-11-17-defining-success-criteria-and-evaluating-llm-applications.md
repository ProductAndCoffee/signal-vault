---
title: "Defining Success Criteria and Evaluating LLM Applications"
url: "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"
date: "2026-11-17"
topic: "ai"
tags:
  - "llm-evaluation"
  - "prompt-engineering"
  - "success-metrics"
  - "testing"
provider: "gpt-6-luna"
---

# Defining Success Criteria and Evaluating LLM Applications

> Set specific, measurable goals for an LLM application, then test prompts with task-specific evaluations and reliable grading.

## Summary

Building a successful LLM application requires defining success criteria that are specific, measurable, achievable, and relevant to user needs. Evaluations should reflect real-world tasks and edge cases, and should be automated where possible so they can be run at scale. Choose grading methods based on the task: code and exact-match checks are efficient and reliable for rigid rules, while human or LLM grading can handle more nuanced judgments. For LLM graders, use clear rubrics and structured outputs, and validate their reliability before scaling.

## Key Insights

- Evaluate applications across multiple dimensions when needed, including measurable safety targets for criteria that may initially seem subjective.
- Build task-specific evaluation sets that reflect actual usage and edge cases; scalable automated grading enables broader testing.
- Use the simplest grading method that reliably measures the criterion, and empirically test LLM graders before relying on them.

## Notable Opinions

- A larger volume of evaluations with somewhat lower-signal automated grading is often more useful than a small set of carefully hand-graded examples.
- Human grading should be avoided when faster, reliable, scalable alternatives can meet the evaluation need.

## Highlights

- The core cycle is to define success, develop test cases, refine the prompt, and test it against held-out evaluations.
- Safety can be quantified—for example, by setting a maximum acceptable rate of toxicity-filter flags across thousands of trials.
- LLM graders work better with detailed rubrics, constrained score formats, and reasoning before producing a judgment.

