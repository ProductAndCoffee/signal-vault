---
title: "A Batteryless NFC Business Card That Lights Up"
url: "https://www.kevin.md/the-business-card-that-lights-up.md/"
date: "2026-09-04"
topic: "engineering"
tags:
  - "nfc"
  - "pcb-design"
  - "energy-harvesting"
  - "core-nfc"
  - "hardware-projects"
provider: "gpt-6-luna"
---

# A Batteryless NFC Business Card That Lights Up

> A custom NFC card uses a phone’s field to power an LED, while a small Core NFC app solves a chip-formatting compatibility problem.

## Summary

The author designed a circuit-board business card with an NFC chip that opens a website and harvests power from a nearby phone to light an LED in Charizard’s tail. The board was generated in KiCad using Python and manufactured with its components assembled, but standard iPhone NFC apps could not format the blank NTAG I²C Plus chip, and the author’s Android phone lacked NFC hardware. A small iPhone app using Core NFC’s low-level commands wrote the URL directly to the chip, making the cards usable. The project highlighted both the potential of briefly powered, batteryless objects and how software compatibility can become the final obstacle in a hardware build.

## Key Insights

- An NFC phone supplies the radio field that powers a passive tag; compatible chips can also provide harvested energy to run a small load such as an LED.
- The NTAG I²C Plus chip’s energy-harvesting capability came with a formatting hurdle: consumer apps expected an NDEF-formatted tag and rejected the blank chip.
- Core NFC can send native commands directly to a tag, allowing a custom app to bypass the limitation and write the URL into the chip’s memory.
- The LED appears to reduce the available power margin, requiring close placement against the phone and creating a tradeoff between brightness and read/write reliability.

## Notable Opinions

- The author sees NFC not just as a way for a phone to read a tag, but as a way for a phone to briefly power an object.
- The author argues that the last software step can be harder than the electronics, even when the physical design and antenna work as intended.
- The author finds programmable, reproducible PCB design especially reassuring for hardware novices.

## Highlights

- “You’re not reading the tag. You’re powering it.”
- The card’s LED runs without a battery, using energy harvested from the phone’s NFC field.
- A roughly 60-line Core NFC app sent the chip’s native write commands and made the URL work on every card.

