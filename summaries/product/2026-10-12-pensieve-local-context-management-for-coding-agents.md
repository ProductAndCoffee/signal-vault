---
title: "Pensieve: Local Context Management for Coding Agents"
url: "https://tedhaley.ca/pensieve/"
date: "2026-10-12"
topic: "product"
tags:
  - "coding-agents"
  - "developer-tools"
  - "local-first"
  - "mcp"
  - "workflow-management"
provider: "gpt-6-luna"
---

# Pensieve: Local Context Management for Coding Agents

> Pensieve connects coding-agent sessions with project work and knowledge, helping developers resume tasks, search code, and track unfinished changes.

## Summary

Pensieve is a free, open-source macOS tool that uses MCP to give coding agents and developers a shared view of agent sessions, branches, pull requests, issue tickets, and connected Slack or other sources. Its Threads mode organizes related work without indexing files or requiring a model, while Developer mode adds local code search and features for mapping expertise and knowledge gaps. The product also helps track unfinished branches, plan steps to ship or discard work, and share task context with coworkers. The article reports benchmark results showing fewer tool calls, lower lookup costs, and faster searches, while emphasizing that files and sessions stay on the user's Mac.

## Key Insights

- Pensieve groups agent sessions with related branches, PRs, tickets, and messages so work can be resumed and loose ends identified.
- Its MCP integration lets agents retrieve relevant code passages with file and line references, with Developer mode adding a local index and search model.
- Ship and Discard workflows identify remaining steps and require user approval before consequential actions such as pushing, merging, or deleting.
- The product is designed to run locally; connected cloud agents may still send the context they read to their own providers.

## Notable Opinions

- The article argues that scattered project context causes developers and agents to lose track of work, and that linking it into task-centered threads can reduce this friction.
- It recommends starting with Threads mode because it requires neither an index nor a model, then enabling Developer mode for local code search and team knowledge features.

## Highlights

- “One task. One thread.”
- The article reports 47% fewer tool calls, 23% lower lookup cost, and 29% faster lookups in a test across 72 tasks in four repositories.
- Pensieve is free, open source under the MIT license, and designed to keep files, code, and sessions on the user's Mac.

