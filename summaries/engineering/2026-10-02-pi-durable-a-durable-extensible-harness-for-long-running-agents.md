---
title: "Pi Durable: A Durable, Extensible Harness for Long-Running Agents"
url: "https://earendil.com/posts/pi-durable/"
date: "2026-10-02"
topic: "engineering"
tags:
  - "pi-durable"
  - "agent-frameworks"
  - "durable-systems"
  - "typescript"
provider: "gpt-6-luna"
---

# Pi Durable: A Durable, Extensible Harness for Long-Running Agents

> Pi Durable is an experimental TypeScript framework for building agents that persist through failures, run concurrently, and can be steered by multiple clients.

## Summary

Alongside Pi 1.0, Earendil introduced Pi Durable, an experimental framework for building agentic applications that can run across JavaScript environments, recover from crashes, handle many conversations concurrently, and support multiple human clients. Its core design makes model requests, tool calls, and other work checkpointed tasks; it also provides pluggable storage, execution environments, extensions, hooks, compaction, and durable application documents. Conversations can fork, use different agents and tools, and continue through handoffs, while developers can replace extension implementations without stopping the harness. The project emphasizes a small, adaptable codebase and invites the community to experiment while its API is still evolving.

## Key Insights

- Pi Durable persists task checkpoints and transcript state so a restarted process can resume unfinished work, with replay behavior determined by whether a tool is safe to rerun.
- A single harness can run independent, forked conversations in parallel, each with its own agent configuration, tools, extensions, and execution environment.
- Extensions make prompts, tools, hooks, and custom tasks composable; typed documents keep application state durable and atomically consistent with conversation history.
- The framework supports late-joining clients that can observe committed state and steer conversations, while background compaction and handoffs enable extended interactions.

## Notable Opinions

- The authors believe Pi 1.0 is now a solid foundation, while stressing that Pi Durable complements rather than replaces the existing coding agent.
- They favor minimalism and malleability, aiming for a harness that agents can understand and developers can adapt to different storage and execution environments.

## Highlights

- “A harness is storage plus the machinery needed to run one or more conversations with large language models in parallel.”
- The harness stores extension and tool names rather than code, allowing updated implementations to take effect after restart or on the next tool call.
- Pi Durable is experimental, and the authors invite developers to explore its examples and help improve the framework.

