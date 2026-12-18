---
title: "OpenCode Desktop and Platform Release: Rune Migration, Performance, and New Workflows"
url: "https://opencode.ai/changelog/v2.6.0"
date: "2026-12-18"
topic: "engineering"
tags:
  - "opencode"
  - "desktop-app"
  - "rust"
  - "ai-tools"
  - "release-notes"
provider: "gpt-6-luna"
---

# OpenCode Desktop and Platform Release: Rune Migration, Performance, and New Workflows

> OpenCode replaces Electron with Rust-based Rune for a faster, lighter desktop app while adding automation, AI, browser, and navigation improvements.

## Summary

OpenCode Desktop and its embedded Web UI have moved from Electron and SolidJS to the Rust-based Rune runtime, with the release reporting up to 100× faster performance, lower memory use, and installers up to 40% smaller. The update adds Psychoscript GUI plugins, richer automation editing, nested subagents, context-aware auto-compaction, expanded image and video generation, browser controls, and improved tab and window management. It also introduces broad terminal, SDK, provider, and desktop refinements, including native previews and terminal support, live generation progress, and smaller desktop updates. Breaking changes affect GUI plugins, navigation layouts, browser-link behavior, Web UI browser requirements and pairing, platform minimums, and several configuration defaults.

## Key Insights

- Replacing Electron with Rune is the release’s central architectural shift, intended to reduce startup time, resource use, and installer size while retaining browser access.
- OpenCode is expanding automation and agent capabilities through editable scripts, optional timeouts, default two-level subagent delegation, and direct session-to-session communication.
- Provider-specific context limits and auto-compaction now better match official Claude and Codex defaults, helping long sessions avoid unnecessary cost and slowdown.
- The migration brings compatibility work: GUI plugins must adopt Psychoscript, navigation options have changed, and the embedded Web UI requires newer browsers and cookie-free pairing.

## Notable Opinions

- The release presents the Rune migration as a substantial improvement in speed, memory use, and distribution size.
- The project signals that Psychoscript is the path toward stable GUI plugins and says it has no further runtime changes planned.

## Highlights

- The release claims up to 100× faster performance, 40 MB CPU and 90 MB GPU memory use, and installers up to 40% smaller.
- Desktop updates can now apply verified binary deltas instead of downloading the full application for every release.
- Users can tear tabs into separate windows, restore closed windows, and reopen draft tabs with attachments for up to seven days.
- Image generation accepts up to 16 reference images and supports 1K, 2K, and 4K resolutions, with live progress in the TUI and Desktop.

