---
title: "OpenCode 2.0: A Unified, Extensible Coding-Agent Platform"
url: "https://anoma.ly/notes/opencode-2-0/"
date: "2026-10-15"
topic: "engineering"
tags:
  - "coding-agents"
  - "developer-tools"
  - "api"
  - "plugins"
  - "automation"
provider: "gpt-6-luna"
---

# OpenCode 2.0: A Unified, Extensible Coding-Agent Platform

> OpenCode 2.0 unifies its interfaces around a local service and adds composable tools, background work, plugins, and an SDK.

## Summary

OpenCode 2.0 runs a shared background service that connects its TUI, web, and desktop interfaces, while exposing APIs and client packages for scripts and custom applications. Its Code Mode lets agents compose MCP and OpenAPI tools in scripts, and background subagents and shell commands support parallel, nonblocking work. The release also stabilizes TUI plugins, uses more than 80 internal plugins to maintain the plugin system, and offers an SDK for building customized OpenCode environments. Upgrading requires attention to breaking changes, including incompatible 1.0 plugins and a redesigned server API.

## Key Insights

- A persistent local service gives OpenCode interfaces and programmatic clients a common session and integration layer.
- Code Mode allows agents to chain tool calls in a script, reducing round trips and keeping large MCP tool collections from bloating context.
- Background subagents and shell commands let agents continue other work while longer tasks run.
- The SDK and plugin architecture make OpenCode adaptable to custom clients, servers, and specialized environments.

## Notable Opinions

- The authors say the previous API had grown haphazardly and needed to be rebuilt from scratch around real user use cases.
- They argue agent harnesses should let increasingly capable models express their orchestration abilities through parallel background work.
- They present implementing nearly every feature as an internal plugin as a way to keep the Plugin API well maintained.

## Highlights

- All OpenCode interfaces now talk to the same central background process.
- Agents can call a tool, process its results, and call another tool in a single script round trip.
- OpenCode can hot-reload plugins, including ones it creates during a session.
- The 2.0 upgrade breaks compatibility with 1.0 plugins and replaces the server API.

