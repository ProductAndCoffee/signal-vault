---
title: "Memorilla: Compact Query-Dependent Memory for Frozen LLMs"
url: "https://arxiv.org/abs/2610.21375"
date: "2026-11-08"
topic: "ai"
tags:
  - "llm-memory"
  - "retrieval"
  - "continual-learning"
  - "long-context"
  - "agents"
provider: "gpt-6-luna"
---

# Memorilla: Compact Query-Dependent Memory for Frozen LLMs

> Memorilla compresses reusable document knowledge into 16 query-dependent memory tokens, improving performance and supporting continual learning in agents.

## Summary

Memorilla helps frozen LLMs use information from large document collections by encoding documents into reusable embeddings and retrieving query-specific content as a fixed set of memory tokens. With 16 tokens, it outperforms baselines including Mem0 and MemoRAG on five of eight benchmarks, and on FactKG achieves 84.33% accuracy while using 108 times fewer tokens than representing the source documents in full. In a TextWorld agent task, it reduces repeated exploration and raises average success from 18.6% with full-history in-context learning to 24.2%.

## Key Insights

- A fixed, compact set of query-dependent memory tokens can give a frozen LLM access to relevant information from a much larger document collection.
- Memorilla’s performance exceeds full-context inference on FactKG while representing source documents with substantially fewer tokens.
- The approach can support continual learning in agents as their interaction histories grow, improving task success and reducing redundant exploration.

## Notable Opinions

- The authors argue that effective memory systems should combine relevant information for each query while keeping the LLM’s context short.
- The authors present Memorilla as a step toward AI systems that can accumulate and use knowledge continually.

## Highlights

- With only 16 memory tokens, Memorilla reaches 84.33% accuracy on FactKG, compared with 80.43% using full-context inference.
- Memorilla uses 108 times fewer tokens to represent the source documents on FactKG.
- In TextWorld, average agent success rises from 18.6% with full-history in-context learning to 24.2%.

