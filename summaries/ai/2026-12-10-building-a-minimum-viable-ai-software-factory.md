---
title: "Building a Minimum Viable AI Software Factory"
url: "https://gauntletai.com/night-school/how-to-build-a-software-factory"
date: "2026-12-10"
topic: "ai"
tags:
  - "ai-agents"
  - "software-engineering"
  - "orchestration"
  - "automation"
  - "quality-assurance"
provider: "gpt-6-luna"
---

# Building a Minimum Viable AI Software Factory

> AI software factories coordinate agents across the development lifecycle, but depend on clear specs, persistent memory, verification, and human oversight.

## Summary

Ash Tilawat presents a minimum viable software factory that turns a ticket into a deployed web app by coordinating agents for specification, architecture, parallel development, review, testing, and deployment. Its core building blocks include a source of truth, persistent memory, an orchestrator, isolated execution environments, agent runtimes, integrations, quality gates, delivery targets, observability, reusable skills, and secrets management. Human approval is placed at vulnerable stages, while traces and evaluations help govern the system. The factory can accelerate greenfield development, but agent coordination, memory decay, and output quality remain challenges, so engineers still need to verify and refine results.

## Key Insights

- As coding agents make code generation faster, the main bottlenecks shift to defining clear specifications, coordinating work, testing, deployment, and verifying results.
- Parallel agents need bounded tasks, explicit file ownership or locking, and durable shared records to prevent conflicting changes and memory loss.
- A reliable factory needs observability first and evaluations next; traces reveal agent decisions, while evals and human rubrics can turn quality expectations into governance checks.
- Simple append-only memory files can preserve decisions and task history across isolated agent sessions without the maintenance burden of a complex memory graph.

## Notable Opinions

- The most valuable part of a software factory is its adaptable framework, not any particular model or tool; components should be replaceable as company needs change.
- A file-based memory system is often preferable to a memory graph because it is simpler to maintain and less prone to ontology drift.
- The demonstrated factory is a starting point, not a finished autonomous system: human engineers remain necessary to bring output from roughly 80% to production quality.

## Highlights

- The engineer of the future is framed as a director managing multiple AI software engineers rather than the sole person writing code.
- The pipeline pauses for human review of the generated specification and architecture before agents begin parallel implementation.
- The speaker identifies memory decay, poor agent coordination, and inadequate evaluations as major failure modes.
- The example factory built low-fidelity Trello and Asana clones in roughly 39–47 minutes for about $21–$27 each.

