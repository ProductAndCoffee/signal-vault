---
title: "Building a Remote-Controlled TV Setup with an ESP32 and AI"
url: "https://qsantos.fr/2026/11/19/making-a-dumb-tv-just-smart-enough/"
date: "2026-11-24"
topic: "engineering"
tags:
  - "esp32"
  - "home-automation"
  - "infrared"
  - "ai-coding"
  - "media-center"
provider: "gpt-6-luna"
---

# Building a Remote-Controlled TV Setup with an ESP32 and AI

> An ESP32 IR device and AI-assisted scripts turned a basic TV setup into a couch-controlled media and gaming system.

## Summary

To avoid repeatedly getting up to configure a desktop connected to an old TV, the author built an ESP32-C3 device that receives remote-control signals and sends commands over Wi-Fi. With Claude’s help, remote buttons launch movies, console emulators, Steam, or fireplace videos, while an admin panel provides a virtual remote, volume tracking, gamepad controls, and a live screen view. After window-management problems, the author moved to separate X sessions for the desktop and TV. The project took about 10 hours, with AI speeding up development but still requiring close supervision and debugging.

## Key Insights

- A simple IR receiver and Wi-Fi-enabled microcontroller can bridge a traditional TV remote to computer software and workflows.
- AI assistance reduced the effort of the initial automation enough to encourage the author to expand the project into a broader media and gaming system.
- AI-generated code still needs careful review: Claude sometimes chose the wrong approach, introduced bugs, or proposed fixes that missed the root cause.

## Notable Opinions

- The author treats programmer laziness as a virtue that motivates useful automation.
- Claude is faster than the author at some implementation tasks, but must be kept on a tight leash.

## Highlights

- A single remote-button press can set up the TV for viewing without leaving the couch.
- The system switches between emulators, Steam, and fireplace videos based on remote commands and controller activity.
- The roughly 10-hour project went beyond the original problem because AI lowered the cost of experimentation.

