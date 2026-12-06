---
title: "Reviewing Anthropic’s Claude Code Eval Tooling"
url: "https://hamel.dev/blog/posts/claude-auto-evals/index.html"
date: "2026-11-17"
topic: "ai"
tags:
  - "claude-code"
  - "evaluation"
  - "llm"
  - "developer-tools"
provider: "gpt-6-luna"
---

# Reviewing Anthropic’s Claude Code Eval Tooling

> Claude’s eval plugin discovers issues well, but its workflow moves too quickly past data exploration and judgment review.

## Summary

Anthropic’s Claude Code plugin adds commands to build evaluations, inspect graders, and improve applications, and a hands-on test used apartment-leasing conversations to assess it. The tool surfaced a broad range of potential issues, but it pushed users to choose an eval before reviewing data, made judgment validation cumbersome, and bundled multiple failure types into a confusing evaluator. The author recommends prioritizing data exploration, careful inspection of judgments, and a better interface for annotation before adopting the plugin, while noting that it may improve after feedback.

## Key Insights

- Eval development should begin with reviewing and sampling real data so teams can identify and prioritize meaningful failures before defining evaluators.
- Judgment review needs enough context and a low-friction interface; asking users to inspect long conversations in files and report corrections in chat hinders validation.
- Evaluators should have clear, focused scopes, and users should be able to inspect the underlying code or judge prompt.
- Despite workflow problems, the plugin showed unusually strong one-shot discovery of issues such as handoff, formatting, and voice-agent failures.

## Notable Opinions

- The author would not use the plugin yet, preferring tools that support data exploration before committing to an evaluator.
- Much of the eval workflow should happen in a web application rather than chat to make exploration and annotation easier.
- An eval tool that does not center the workflow on examining data is not worth using.

## Highlights

- “It’s still better to look at your data iteratively with an agent, but this was the strongest performance I’ve seen with a more ‘one-shot’ issue discovery approach.”
- The plugin bundled four distinct call-transfer checks into one evaluator, mixing an LLM judge with code-based evaluations.
- The author expects the plugin to change after sharing feedback with its creator.

