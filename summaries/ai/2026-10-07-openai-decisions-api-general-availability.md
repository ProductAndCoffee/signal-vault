---
title: "OpenAI Decisions API General Availability"
url: "https://developers.openai.com/api/docs/guides/decisions"
date: "2026-10-07"
topic: "ai"
tags:
  - "decisions-api"
  - "openai"
  - "model-evaluation"
  - "prompt-caching"
  - "api"
provider: "gpt-6-luna"
---

# OpenAI Decisions API General Availability

> The Decisions API provides fast, typed evaluations of text, images, JSON, and conversation history for classification, routing, and scoring.

## Summary

The generally available Decisions API uses gpt-6-luna to return typed answers—predicate probabilities, choices from supplied options, or scores across ordered levels—about 10 times faster than the Responses API. It supports text, images, structured JSON, conversation and tool history, up to 400 questions per request, prompt caching, usage reporting, Private Link, and GPT-Live integration. The article explains request structure, question design, answer interpretation, pricing, caching, and data controls, and distinguishes Decisions from Structured Outputs and function calling. It recommends calibrating thresholds with labeled examples and using observable criteria, distinct choices, and clearly defined score levels.

## Key Insights

- Use predicates for whether a condition is true, choices for unordered categories, and scores for ordered levels; scores are probability-weighted averages of level indices.
- Questions can share common evidence, but decisions that depend on an earlier answer require separate requests.
- Thresholds for routing or review should be calibrated with labeled examples and reflect the costs of false positives and false negatives.
- Prompt caching reuses an identical shared-input prefix of at least 1,024 tokens; question content is not part of that reusable prefix.

## Notable Opinions

- The API is best suited to applications that need typed evaluations, while Responses with Structured Outputs or function calling is preferable for schema-shaped generation or tool requests.
- Questions should focus on observable criteria, with concise choice descriptions and distinct definitions for adjacent score levels.

## Highlights

- The API evaluates text, images, and JSON and returns typed answers about 10x faster than the Responses API.
- A request can include up to 400 questions, and each answer is identified by its unique question name.
- The currently supported model is gpt-6-luna; uncached Decisions input costs $0.10 per million tokens, and output tokens are not charged.

