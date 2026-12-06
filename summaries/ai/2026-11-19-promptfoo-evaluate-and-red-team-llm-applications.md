---
title: "Promptfoo: Evaluate and Red-Team LLM Applications"
url: "https://www.promptfoo.dev/docs/intro/"
date: "2026-11-19"
topic: "ai"
tags:
  - "llm-evaluation"
  - "red-teaming"
  - "prompt-engineering"
  - "open-source"
provider: "gpt-6-luna"
---

# Promptfoo: Evaluate and Red-Team LLM Applications

> Promptfoo helps teams test LLM prompts, models, and applications for quality, reliability, and security using repeatable evaluations.

## Summary

Promptfoo is an open-source CLI and library for evaluating and red-teaming LLM applications, with support for many model providers and custom APIs. It enables teams to compare outputs across prompts and test cases, automatically score results, and identify security vulnerabilities and compliance risks. Its workflow is to define representative cases, configure providers and evaluations, review results, and expand tests as new failures and user feedback emerge. Evaluations run locally, while red-team generation may use hosted services.

## Key Insights

- Repeatable, use-case-specific test cases help teams compare prompts and models and improve reliability over time.
- Promptfoo combines quality evaluation with automated security testing and risk reporting.
- Declarative tests, caching, concurrency, live reloading, and multiple interfaces make evaluations easier to integrate into developer workflows.

## Notable Opinions

- The project advocates building an expanding test suite from core use cases, known failure modes, and real user feedback.
- It presents local execution, open-source code, and language-agnostic workflows as important advantages for teams.

## Highlights

- “Use repeatable tests to compare prompts and models, then add cases as you find failures.”
- Evaluations can be run as a CLI, library, or part of CI/CD.
- Matrix views compare outputs across prompts and inputs, while high-level reports summarize vulnerabilities and risks.

