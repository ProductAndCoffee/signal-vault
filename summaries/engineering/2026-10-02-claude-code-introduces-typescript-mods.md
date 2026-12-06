---
title: "Claude Code Introduces TypeScript Mods"
url: "https://claude.com/blog/claude-code-mods"
date: "2026-10-02"
topic: "engineering"
tags:
  - "claude-code"
  - "typescript"
  - "plugins"
  - "developer-tools"
  - "customization"
provider: "gpt-6-luna"
---

# Claude Code Introduces TypeScript Mods

> Claude Code mods let users customize prompts, tools, permissions, and UI through TypeScript functions packaged as plugins.

## Summary

Mods are TypeScript functions that hook into Claude Code events to rewrite prompts, change tool calls, handle permission requests, redact output, and customize the interface. They run in the CLI and desktop app, can be created with Claude Code, and are distributed through plugins; because they have the same machine access as Claude Code and are not sandboxed, users should install only trusted mods. Mods can also replace built-in features, while teams and enterprise admins can manage plugin access and use security defaults or custom mods for controls such as production safeguards and audit logging.

## Key Insights

- Mods extend beyond hooks by allowing users to modify or replace events, customize UI, and add new functionality.
- Mods load in sequence, enabling them to be combined, while plugin controls give administrators a way to manage which mods users can install.
- Mods are not sandboxed and inherit Claude Code’s access to the machine, making source trust and managed security controls important.
- The built-in /diff feature is already delivered as a mod, and more built-in features may move to this model.

## Notable Opinions

- The authors believe developers should be able to shape Claude Code to their workflows without waiting for the product team to add features.
- The authors envision Claude Code as a small core that users can pare down and extend with the features they want.

## Highlights

- “A mod can rewrite a prompt, add new UI, replace a built-in feature, or add entirely new functionality.”
- “They aren’t sandboxed, and you should only install mods from sources you trust.”
- Teams can use mods for CI/CD status displays, production safeguards, and audit logging.

