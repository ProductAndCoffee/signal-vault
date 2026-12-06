---
title: "Building a Text-to-SQL System with Claude"
url: "https://platform.claude.com/cookbook/capabilities-text-to-sql-guide"
date: "2026-11-17"
topic: "ai"
tags:
  - "text-to-sql"
  - "claude"
  - "prompt-engineering"
  - "rag"
  - "llm-evaluation"
provider: "gpt-6-luna"
---

# Building a Text-to-SQL System with Claude

> A practical guide to improving Claude-generated SQL with schema-aware prompts, examples, retrieval, execution feedback, and systematic evaluation.

## Summary

The guide demonstrates a Claude-based Text-to-SQL workflow using a sample SQLite database, starting with schema-aware prompts and improving them with input-output examples and structured reasoning. For larger schemas, it recommends retrieving relevant schema details with RAG, while a self-improvement loop executes generated SQL and uses errors or results to refine queries. It also outlines evaluation of syntax, semantics, result correctness, and complex queries, noting that Sonnet performed more consistently than Haiku in the reported run but used more time, tokens, and cost.

## Key Insights

- Providing the database schema and representative examples helps the model produce more accurate and consistent SQL.
- RAG can scale schema context by retrieving relevant tables and columns for each question; keeping this retrieval current and context-aware is important.
- Executing generated queries and feeding back errors supports iterative refinement, but evaluation should check both query validity and whether results match the user's intent.
- Model selection involves tradeoffs: the reported Sonnet run had higher pass consistency, while Haiku offered lower latency, token use, and cost.

## Notable Opinions

- The author argues that Text-to-SQL can make organizational data more accessible to nontechnical users and speed up analysis.
- The author recommends augmenting schema prompts with data samples, column statistics, data-quality notes, and business context to improve query generation.

## Highlights

- The guide builds from a basic schema-aware prompt to few-shot examples, RAG, and execution-based self-improvement.
- Evaluation should distinguish syntactic validity, semantic alignment, result correctness, and performance on increasingly complex queries.
- Schema retrieval can be improved with usage frequency, freshness filters, relationship-aware embeddings, and regular updates.

