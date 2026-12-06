---
title: "AI Evals: Benchmarks vs. Product-Specific Tests"
url: "https://hamel.dev/blog/posts/evals-faq/what-are-llm-evals.html"
date: "2026-11-17"
topic: "ai"
tags:
  - "ai-evaluation"
  - "product-quality"
  - "model-benchmarks"
  - "llm-judges"
provider: "gpt-6-luna"
---

# AI Evals: Benchmarks vs. Product-Specific Tests

> Model benchmarks help shortlist models, but product evals reveal whether an AI system works for your users and business.

## Summary

AI evaluations systematically measure whether a system meets desired quality standards, with multiple tests often needed to capture different failure modes. Model benchmarks compare general-purpose models on shared tasks, while product evals assess the complete product—including models, prompts, retrieval, tools, and application code—against domain-specific needs. Product evals can use code assertions, human review, LLM judges, or online experiments, and their results support a loop of tracing failures, creating targeted tests, making improvements, and rerunning evaluations.

## Key Insights

- Benchmark scores can help identify promising models, but they do not establish whether a model works well within a particular product or workflow.
- Product evals should target failures that matter to users and the business, such as selecting the correct order and confirming a tool action succeeded.
- Evaluation results become useful improvement data when teams analyze real traces, turn important failures into tests, and rerun those tests after changes.

## Notable Opinions

- Teams should focus on product-specific evaluations rather than relying on general model benchmarks to judge their own AI products.
- The best evaluation method depends on the particular failure being measured.

## Highlights

- “Most AI products need several evals because they can fail in different ways.”
- Product evals cover the full system: the model, prompts, retrieval, tools, and application code.
- The evaluation process is iterative: discover failures, create targeted evals, guide changes, and test again.

