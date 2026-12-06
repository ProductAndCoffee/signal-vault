---
title: "Prompting and Harness Practices for Claude Opus 5.5"
url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5"
date: "2026-09-28"
topic: "ai"
tags:
  - "claude-opus-5-5"
  - "prompting"
  - "ai-agents"
  - "model-evaluation"
  - "automation"
provider: "gpt-6-luna"
---

# Prompting and Harness Practices for Claude Opus 5.5

> Claude Opus 5.5 is faster and more efficient than Opus 5, but benefits from recalibrated effort, progress handling, and task-specific harnesses.

## Summary

Claude Opus 5.5 produces tokens over 30% faster and often completes tasks with fewer tokens than Opus 5, so existing prompts may still work, but effort settings, token limits, and integrations should be tested anew. The guide covers managing always-on thinking, unattended agent runs, progress updates, multiagent time budgets, connected-app context gathering, refusal handling, pasted-text injection defenses, visual tools, and frontend design direction. Anthropic reports strong gains in coding, knowledge work, communication, visual understanding, and computer use, while emphasizing that results and tradeoffs should be validated on each application’s own tasks.

## Key Insights

- Medium effort is a sensible starting point: Opus 5.5 at medium matched or exceeded Opus 5 at high on some coding and knowledge-work evaluations, while lower effort can reduce cost and latency.
- Agent harnesses should distinguish progress reports from task completion, track remaining work, wait for background jobs, and expose progress-update blocks to users.
- Time budgets can improve multiagent parallelization and completion speed, but they are advisory and may slightly reduce search or verification.
- For reliability, integrations should mark pasted untrusted text, inspect response block types, allocate enough tokens for thinking, and use image tools for especially dense visual inputs.

## Notable Opinions

- Anthropic recommends measuring effort levels on application-specific evaluations rather than carrying over settings from Opus 5.
- The guide favors targeted system-prompt instructions and harness support over broad instructions such as asking the model to think carefully or avoid a generic AI look.

## Highlights

- Opus 5.5 generates output tokens more than 30% faster than Opus 5 and tends to use fewer tokens for the same task.
- At default medium effort, Opus 5.5 matched the computer-use success rate Opus 5 achieved only at a much higher effort setting.
- A text-only end-of-turn response can be a progress report rather than proof that an unattended task is complete.
- For dense charts, diagrams, and screenshots, higher-resolution images and tools for cropping, zooming, and measurement can improve accuracy.

