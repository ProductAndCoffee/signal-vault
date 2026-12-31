---
title: "Review of a Budget Zigbee mmWave Presence Sensor"
url: "https://shkspr.mobi/blog/2026/12/feeling-the-motion-a-4-in-1-zigbee-sensor-_tze284_gnpflcoq-ts0601/"
date: "2026-12-30"
topic: "product"
tags:
  - "zigbee"
  - "mmwave"
  - "home-assistant"
  - "smart-home"
  - "sensor-review"
provider: "gpt-6-luna"
---

# Review of a Budget Zigbee mmWave Presence Sensor

> A cheap, highly sensitive mmWave sensor detects motion through obstacles, but needs a Home Assistant quirk and has unreliable humidity and battery readings.

## Summary

This inexpensive Zigbee sensor combines mmWave motion detection with temperature, humidity, and illuminance sensing, but requires a custom ZHA quirk to work in Home Assistant. Its standout feature is exceptionally sensitive motion detection, including through a wooden door and even between floors, so placement and sensitivity settings matter. Temperature readings were consistently low, humidity readings were poor, and battery estimates fluctuated sharply; illuminance was adequate. The reviewer considers it a strong low-cost choice for motion detection, with caveats around its secondary measurements and uncertain battery life.

## Key Insights

- The mmWave detector can sense subtle movement through doors and floors, making it more capable than a typical PIR sensor but also prone to unwanted triggers.
- Home Assistant ZHA support requires a custom quirk, and some expected configuration options, such as sensor offsets and reporting intervals, are unavailable through it.
- Temperature tracking was broadly consistent but low, while humidity readings differed substantially from a reference device.
- Battery-level readings fluctuated considerably over a short period, leaving actual battery life uncertain.

## Notable Opinions

- The reviewer sees mmWave as a cheap and effective option when motion needs to be detected through walls or doors.
- The sensor is excellent for presence detection, but its humidity measurement is not dependable and its temperature reading is suitable only for rough guidance.

## Highlights

- At medium sensitivity, the sensor detected people walking past a closed wooden door about one metre away.
- Even when lying flat on a table, it detected movement in the room above.
- The reviewer recommends carefully considering the sensor's placement and direction to avoid unwanted triggering.

