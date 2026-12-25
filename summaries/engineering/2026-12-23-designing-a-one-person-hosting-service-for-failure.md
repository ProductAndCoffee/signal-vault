---
title: "Designing a One-Person Hosting Service for Failure"
url: "https://blog.leonbecker.de/what-one-person-can-actually-operate/"
date: "2026-12-23"
topic: "engineering"
tags:
  - "reliability"
  - "static-sites"
  - "reconciliation"
  - "sqlite"
  - "solo-operations"
provider: "gpt-6-luna"
---

# Designing a One-Person Hosting Service for Failure

> Stelae uses static publishing, reconciliation, independent alerts, and simple stateful components to stay manageable without an operations team.

## Summary

Stelae keeps customer editing environments on its infrastructure but publishes static sites to destinations customers own, so outages or shutdowns do not take their public sites offline. A fifteen-minute reconciliation loop repairs drift across containers, payments, application state, backups, and other resources, while finite state machines, bounded work, independent alerting, external heartbeats, and verified backups help detect and contain failures. The service uses SQLite with startup checks for required settings, and WordPress containers sleep when idle; static exports preserve common site content but not request-time features such as checkout or member areas. The architecture prioritizes simplicity and comprehensibility for a solo operator rather than serving as a universal model for larger teams.

## Key Insights

- Publishing to customer-owned infrastructure separates the availability of the public site from the availability of the editing service.
- Periodic reconciliation repairs discrepancies between trusted sources of state, limiting how long failures persist without requiring complex real-time orchestration.
- Independent alerting, external heartbeats, and integrity-checked backups address failures the application cannot repair or report from within its own machine.
- Static exports improve security and reduce runtime infrastructure, but are a poor fit for features that require dynamic server-side behavior.

## Notable Opinions

- For a one-person service, a system the operator fully understands is preferable to one that is theoretically superior but practically opaque.
- A service should avoid making customers depend on an uptime promise when its architecture can keep their live sites available independently.
- Static publishing is a good trade for blogs, portfolios, small business sites, and documentation, but not for shops.

## Highlights

- The system assumes nobody will be there when something breaks, and tries to be boring enough for that to be fine.
- Each reconciliation pass compares two things that can drift apart and repairs the difference.
- If the machine is gone, silence is the signal: external monitors detect missed heartbeats.
- The public site has no PHP, database, or login form facing the internet; the private editor spends most of its life stopped.

