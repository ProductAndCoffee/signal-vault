---
title: "BookedOS: Open Android Built for E-Ink"
url: "https://bookedos.dev/"
date: "2026-12-23"
topic: "engineering"
tags:
  - "e-ink"
  - "android"
  - "open-source"
  - "display-engine"
  - "boox"
provider: "gpt-6-luna"
---

# BookedOS: Open Android Built for E-Ink

> BookedOS is an open-source Android system with a custom display engine and apps designed specifically for e-ink devices.

## Summary

BookedOS is a free, open-source Android system based on LineageOS 24 and Android 17, initially supporting the Boox Go 7. Its custom display engine selects e-ink refresh modes for different screen changes and apps, supporting features such as responsive pen drawing, page-based refresh, partial keyboard redraws, and cleanup of ghosting marks. The system includes e-ink-oriented apps for notes, reading, RSS feeds, typing, settings, and clocks, and works without a Google account. Installation backs up the whole device, while signed updates can be installed over Wi-Fi or from a computer and can revert after repeated startup failures.

## Key Insights

- The display engine adapts refresh behavior to the type of screen change, with settings available by app.
- BookedOS replaces stock firmware and provides a collection of built-in apps designed for e-ink use.
- Installation erases personal data, so the installer creates a verified full-device backup that can also restore stock firmware.
- Updates are signed and verified, with an automatic fallback to the previous system after repeated failed starts.

## Notable Opinions

- The project takes the view that e-ink devices benefit from an operating system and display controls designed specifically for their panels.
- BookedOS emphasizes user independence through open-source licensing and operation without Google apps or an account.

## Highlights

- The engine draws a pen stroke on the panel as the user writes, then uses the completed stroke from Notes for cleanup.
- The Reader supports EPUB, OPDS catalogs, and library books through Libby.
- BookedOS is licensed under GNU AGPL v3 and is free to use.

