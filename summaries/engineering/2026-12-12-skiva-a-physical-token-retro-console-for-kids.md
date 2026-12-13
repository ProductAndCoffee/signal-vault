---
title: "Skiva: A Physical-Token Retro Console for Kids"
url: "https://simedw.com/2026/12/10/skiva-retro-console/"
date: "2026-12-12"
topic: "engineering"
tags:
  - "retro-gaming"
  - "raspberry-pi"
  - "nfc"
  - "3d-printing"
  - "parental-controls"
provider: "gpt-6-luna"
---

# Skiva: A Physical-Token Retro Console for Kids

> Skiva combines NFC game tokens, individual play limits and save states in a custom Raspberry Pi retro console.

## Summary

Skiva is a home-built retro gaming console designed to make games tangible and playtime easier to manage: children use personal character tokens and 3D-printed mini-vinyls with NFC tags to select profiles and games. A Raspberry Pi 5 runs a custom Rust application using SDL3 and libretro, with daily time allowances, automatic save states, a physical pause button and a phone-based parent dashboard. The project’s enclosure and tokens were designed and printed by the author, who also describes solving mechanical and NFC-related LED issues; the finished v1 cost about £208 ($271) and supports SNES, N64, GBA and PlayStation games.

## Key Insights

- Physical NFC tokens replace menus with a simple, child-friendly way to select a player and launch a game.
- The console automatically saves each child’s separate game state when a disc is removed or their allotted time expires.
- The build combines a Raspberry Pi, Rust, SDL3, libretro, NFC readers and a Phoenix LiveView dashboard, with 3D-printed parts designed in code using build123d.
- Prototyping uncovered practical hardware problems, including an unreliable turntable motor and NFC interference with the LED data signal.

## Notable Opinions

- The author believes physical objects can make a game console feel more engaging and intuitive than a screen full of menus.
- They argue that 3D printing, inexpensive electronics and LLM assistance have made building custom physical devices far more accessible.

## Highlights

- “Each kid has their own character token, daily time allowance and save states.”
- “Lift the vinyl off and the game is automatically saved.”
- The LED ring acts as a visual countdown, and a physical button pauses both the game and its timer.
- The author ordered most components on Thursday and had a working console by Sunday evening.

