---
title: "YC’s QM: A Multi-Tenant Operating System for Company Agents"
url: "https://atul4u.medium.com/inside-qm-a-system-design-teardown-of-y-combinators-multiplayer-agent-harness-d5482cd8d5d3"
date: "2026-09-09"
topic: "engineering"
tags:
  - "multi-agent"
  - "security"
  - "infrastructure"
  - "deployment"
  - "yc"
provider: "gpt-6-luna"
---

# YC’s QM: A Multi-Tenant Operating System for Company Agents

> QM scales agents across an organization by isolating each person and shared room while centralizing policy, durable state, and infrastructure.

## Summary

Y Combinator’s open-source QM is an experimental agent platform built around isolated scopes for people and shared spaces, each with its own memory, files, credentials, permissions, sandbox, and background work. A central, model-agnostic core enforces identity and policy, stores durable state in Postgres, and exposes Slack, web, and admin interfaces as plugins. The article explains the security postures and their limitations, outlines how to deploy and customize QM in your own cloud, and recommends beginning with a small, reversible workflow in Strict mode.

## Key Insights

- Making scope a first-class unit allows personal and shared agent workspaces to coexist without collapsing memory, credentials, and permissions into one organization-wide context.
- A central core, durable database, persistent sandbox, and narrow tool surface enable consistent policy enforcement and background work across different models and interfaces.
- QM’s content screening and command policies are safeguards, not security boundaries; deployment teams must assess sandbox isolation, credential handling, admin access, and other documented limitations.
- The project is aimed at infrastructure-capable organizations and is still experimental, so deployments should be tested in a non-production environment and expanded cautiously.

## Notable Opinions

- The author argues that QM is a valuable reference architecture even for teams that never deploy it, particularly for its treatment of scope, policy, and pluggable interfaces.
- The author recommends starting with Strict posture and a harmless, reversible workflow, while treating QM’s 0.1.0 status and security limitations seriously.

## Highlights

- “Treating scope as a first-class primitive” is the central idea for scaling agents without creating a shared-state disaster.
- QM describes its command policy as “a speed bump against mistakes and injection, not a sandbox boundary.”
- The recommended rollout: “start small, start Strict and keep it reversible.”

