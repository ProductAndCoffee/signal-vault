---
title: "Production Pitfalls of Routing Open Models Through Multiple Providers"
url: "https://mmoustafa.com/blog/so-you-want-to-use-openrouter/"
date: "2026-09-11"
topic: "engineering"
tags:
  - "llm-inference"
  - "model-routing"
  - "provider-reliability"
  - "tool-calling"
  - "production-engineering"
provider: "gpt-6-luna"
---

# Production Pitfalls of Routing Open Models Through Multiple Providers

> Identical open-model weights can behave very differently across providers, so benchmark and validate each endpoint in your production environment.

## Summary

Drawing on more than 18 million messages handled by the Olly assistant, the author describes how providers serving the same model weights can differ substantially in benchmark performance, vision support, reasoning-effort behavior, and request handling. Declared quantization is a poor quality proxy, and tool calls, reasoning history, and empty responses may require provider-specific validation and defensive parsing. The author recommends testing from production infrastructure, monitoring real outputs rather than trusting HTTP status codes or model capability labels, and preserving fallback options because providers can become unavailable or rate-limited.

## Key Insights

- Provider implementations—including hosting, precision, optimizations, and parsers—can make identical model weights perform very differently, especially on tool-use tasks.
- Validate endpoint capabilities and response contents directly: image support, reasoning settings, tool-call formatting, history requirements, and nonempty completions can vary by provider.
- Declared quantization does not reliably predict quality; provider-specific benchmark results are more useful, and restrictive filters can reduce failover options.
- Probe providers from production infrastructure and retain resilient fallback routing, since rate limits and model availability can change unexpectedly.

## Notable Opinions

- The author argues that a model name alone is not a sufficient basis for choosing an endpoint; the provider is effectively part of the model in real-world use.
- A successful HTTP 200 response should not be treated as success unless it contains usable content or a tool call.
- The author recommends filtering by relevant benchmark performance rather than declared precision.

## Highlights

- “The same model on paper” can be “very different models in real life” across providers.
- For agents, a 20-point swing in tool-use performance “is not noise.”
- “A 200 tells you the request was served, not that there's an answer in it.”
- “Benchmark from where prod runs,” with more samples than feels necessary.

