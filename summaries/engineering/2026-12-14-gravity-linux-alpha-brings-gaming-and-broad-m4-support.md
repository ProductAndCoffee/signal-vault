---
title: "Gravity Linux Alpha Brings Gaming and Broad M4 Support"
url: "https://gravitylinux.org/blog/m4-release/"
date: "2026-12-14"
topic: "engineering"
tags:
  - "gravity-linux"
  - "apple-silicon"
  - "linux"
  - "vulkan"
  - "gaming"
provider: "gpt-6-luna"
---

# Gravity Linux Alpha Brings Gaming and Broad M4 Support

> Gravity Linux’s Alpha supports tested M4 Macs and MacBook Neo, with Vulkan gaming, improved audio, and ongoing work toward M5 support.

## Summary

Gravity Linux has released an Alpha for M4-class Macs and MacBook Neo, offering KDE, GNOME, or Sway, external display support, a rebuilt installer, and a new audio stack. Vulkan 1.4 and DirectX translation enable many Windows games to run, with Elden Ring reaching about 40–45 fps at 1080p on an M4 Mac mini. The release has device-specific limitations, and untested hardware is gated behind Developer Mode. M5 reverse-engineering work is largely complete, but broader support depends on access to hardware; the project is also prioritizing stability, upstreaming, and community contributions.

## Key Insights

- The Alpha’s support varies by device: core-team-tested models have broad validation, while untested Macs remain behind an installer Developer Mode flag.
- Gaming depends on translating Windows APIs and x86-64 code to Linux, Vulkan, and ARM64; optimized GPU drivers help offset the resulting performance overhead.
- The new audio system combines a reverse-engineered userspace daemon, redesigned kernel driver, device calibration, and a DSP pipeline.
- Further M5 support is technically progressing but constrained by limited access to hardware for testing.

## Notable Opinions

- The project’s authors believe the new audio stack is the best audio stack on any Linux laptop.
- The team considers hardware testing essential and is unwilling to release support for M5 Pro or Max devices without access to those machines.
- The authors argue that modern LLMs have helped them understand and optimize Apple Silicon GPU behavior.

## Highlights

- Elden Ring reportedly runs at around 40–45 fps at 1080p on an M4 Mac mini.
- The team says its rewritten GPU kernel driver has delivered more than twice the performance of its original driver in some tests.
- The installer now offers both GUI and TUI options and was rewritten in Swift with more validation and error handling.
- The project estimates that access to the necessary hardware could enable support for all M5-class Macs within one to two weeks.

