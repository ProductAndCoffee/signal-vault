---
title: "Linux Power-Efficiency Gains on an M4 Max MacBook Pro"
url: "https://axxzywastaken.github.io/aurora-feed/"
date: "2026-12-28"
topic: "engineering"
tags:
  - "linux"
  - "battery-life"
  - "apple-silicon"
  - "power-management"
  - "graphics"
provider: "gpt-6-luna"
---

# Linux Power-Efficiency Gains on an M4 Max MacBook Pro

> A coordinated set of Linux, graphics, display, and power-management fixes cut MacBook Pro power use by 32–64% without reducing peak 3D performance.

## Summary

On a 16-inch M4 Max MacBook Pro, 18 Linux battery-efficiency fixes plus graphics-driver and desktop changes reduced measured power use by 32% at idle, 45% during light desktop use, 64% for windowed video, 58% for browser video, and 63% during continuous scrolling. The gains came from several layers: letting display hardware handle static frames and video, powering down unused hardware, reducing GPU and compositor work, and keeping background tasks on efficient CPU cores. Peak 3D performance remained unchanged, deep sleep worked, and idle draw reached 2.38 W versus 4.78 W on macOS at matching brightness. Measurements used a very dim screen, so battery-life estimates will be lower at brighter settings.

## Key Insights

- The improvements were cumulative rather than attributable to one driver: display behavior, idle hardware, GPU/compositor work, and CPU scheduling all contributed.
- Hardware video underlay reduced GPU wake-ups from 242 per second to 0.6 per second, bringing windowed video power use down from 8.83 W to 3.16 W.
- A compositor blur bug caused nine drawing passes per scrolling frame; fixing it reduced the work to one pass and saved about 1 W.
- The screen is now the largest idle power cost: lighting the panel adds about 1.35 W, while the awake laptop with the screen off uses 1.05 W.

## Notable Opinions

- The author emphasizes that battery gains came from system-wide optimization, not just a better GPU driver.
- The author presents the results as evidence that substantial power savings do not require sacrificing peak graphics performance.

## Highlights

- Windowed video power fell 64%, from 8.83 W to 3.16 W.
- Idle power was 2.38 W on Linux versus 4.78 W on macOS at matched screen brightness.
- Peak 3D performance was unchanged: glmark2 scored 4962, with no frame-rate loss or GPU faults.

