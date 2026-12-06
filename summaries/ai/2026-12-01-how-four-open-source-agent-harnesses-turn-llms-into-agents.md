---
title: "How Four Open-Source Agent Harnesses Turn LLMs into Agents"
url: "https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-agent-harnesses"
date: "2026-12-01"
topic: "ai"
tags:
  - "ai-agents"
  - "agent-harnesses"
  - "llm-tools"
  - "memory-systems"
  - "open-source"
provider: "gpt-6-luna"
---

# How Four Open-Source Agent Harnesses Turn LLMs into Agents

> Agent harnesses shape an LLM’s capabilities through tools, memory, sessions, and workflows, so choosing one depends on the intended use.

## Summary

An agent harness surrounds a stateless LLM with prompts, tools, memory, session storage, and guardrails, and can strongly influence how the resulting agent behaves. Using TinyAgent as an educational baseline, the article compares Pi’s minimal terminal-based design, OpenCode’s shared server and scripted tool orchestration, Hermes’s personal-assistant features and self-improving skills, and OpenClaw’s extensive chat integrations, scheduled heartbeat, and memory consolidation. Across the frameworks, the core reasoning-and-action loop remains similar, while their differing approaches to persistence, context management, and personalization suit different needs.

## Key Insights

- The harness is more than a wrapper: it determines how an LLM accesses tools, retains context, handles sessions, and interacts with the world.
- All the compared frameworks use a ReAct-like loop, but add different capabilities such as compaction, subagents, code-based tool orchestration, or persistent memory.
- Greater complexity supports broader use cases: coding-focused harnesses are comparatively lean, while personal assistants add chat channels, user preferences, scheduled tasks, and long-term recall.
- Harness choice should reflect the desired workflow and capabilities rather than codebase size alone.

## Notable Opinions

- The author argues that a harness can influence an agent’s output as much as, or perhaps more than, the choice of model.
- The author values simple design techniques, such as restricting available tools to guide planning, over elaborate specialized architectures.
- The author views OpenClaw’s overnight memory consolidation as a useful parallel to how people process experiences during sleep.

## Highlights

- “From words to actions and from LLMs to agents.”
- TinyAgent demonstrates that a working educational agent loop can fit in fewer than twenty lines of Python.
- Pi saves conversation turns with parent pointers, enabling users to branch or revert a session much like in Git.
- OpenClaw combines periodic heartbeats with memory flushes and scheduled “dreaming” to preserve and consolidate information.

