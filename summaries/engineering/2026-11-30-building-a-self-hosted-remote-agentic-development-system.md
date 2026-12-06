---
title: "Building a Self-Hosted Remote Agentic Development System"
url: "https://kudmitry.com/articles/self-hosted-software-development-factory/"
date: "2026-11-30"
topic: "engineering"
tags:
  - "agentic-coding"
  - "self-hosting"
  - "virtualization"
  - "infrastructure"
  - "security"
provider: "gpt-6-luna"
---

# Building a Self-Hosted Remote Agentic Development System

> A self-hosted Proxmox setup runs isolated coding agents around the clock, with automated provisioning, controlled access, and Forgejo-based workflows.

## Summary

The author moves demanding AI-assisted development from a laptop to an always-on home server running Proxmox VMs, separated VLANs, and self-hosted services such as Forgejo, DNS, CI, and secret management. A custom provisioning tool creates disposable development environments, while a webhook-driven harness launches agents for Forgejo issues and scheduled jobs, with tighter permissions for riskier tasks. The workflow supports human review and intervention, preserves project knowledge in the repository, and sends failure notifications. The author sees the system as a practical way to delegate work to agents without giving up control or relying on hosted services.

## Key Insights

- Disposable, code-provisioned VMs make agent environments easier to recreate and limit the impact of a compromised or misbehaving agent.
- Network segmentation and least-privilege access reduce the risks of agents reaching management services, credentials, or deployment keys.
- Forgejo issues and scheduled Markdown jobs provide a familiar interface for directing agents, while tmux keeps their work inspectable and interactive.
- Storing durable agent knowledge in project files ensures it survives VM replacement and remains available across sessions.

## Notable Opinions

- The author prefers self-hosted, existing services over subscriptions, custom control panels, or tools built around someone else’s workflow.
- AI made a complex personal infrastructure project achievable and enjoyable, but the author is concerned that AI summaries and scraping are reducing readership of human-written work.

## Highlights

- The system is designed so a compromised agent cannot freely scan the network or access deployment secrets.
- Scheduled agents run under a separate Linux user without sudo or direct Forgejo access; a harness validates their proposed outputs.
- The author describes the result as an “autonomous remote agentic development factory” that can be managed through Forgejo, even from a phone.

