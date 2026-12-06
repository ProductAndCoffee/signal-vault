---
title: "Building an Illustrated Home Assistant Dashboard"
url: "https://antonfrolov.substack.com/p/i-hired-an-illustrator-to-draw-my"
date: "2026-10-09"
topic: "engineering"
tags:
  - "home-assistant"
  - "smart-home"
  - "dashboards"
  - "illustration"
  - "home-automation"
provider: "gpt-6-luna"
---

# Building an Illustrated Home Assistant Dashboard

> An illustrated floor-plan dashboard made Home Assistant easier for the family to use, combining custom artwork with standard cards and a TV kiosk.

## Summary

The author replaced an unpopular Home Assistant interface with an illustrated, interactive floor plan designed to make smart-home controls inviting and easy to understand. They commissioned room-specific artwork, supplying reference materials and a technical brief that required day and night versions, animated device states, and files aligned on a shared canvas. The dashboard uses Home Assistant’s picture-elements card, YAML files for reusable floor layouts, and a kiosk setup on the TV; separate views support individual floors, the garden, and the whole house. Although the TV is mainly for viewing, its visibility encouraged family members to use the dashboard on their phones and computers when they need to control devices.

## Key Insights

- A precise artwork brief—especially requiring every asset to share the same canvas and position—prevents extensive alignment work during implementation.
- Animated WebP images, conditional layers, and picture-elements can create responsive device visuals without custom code.
- Reusable YAML files let the same floor elements appear in both individual views and a combined view, avoiding duplicate configuration.
- Putting the dashboard on a TV made it visible to the whole household and prompted family members to access it on devices they could interact with.

## Notable Opinions

- The author argues that the illustration is the core of this kind of dashboard, so finding the right artist and preparing the brief account for much of the project’s effort.
- The author prefers the illustrated floor-plan approach over the 3D dashboards they encountered, where the model was often static and controls appeared as a separate layer of icons.
- The author recommends testing claims about device-browser compatibility rather than trusting reports based on a different feature, such as a TV’s photo viewer.

## Highlights

- “That one rule saves days of lining things up later”: export every asset on a shared canvas with its position preserved.
- The dashboard uses still images for devices that are off and short animated WebP loops for devices that are on.
- A full-house view combines the floors and garden, while dedicated views make individual areas practical on smaller screens.
- The TV became a shared visual display, while phones and computers remained the practical way to tap controls.

