---
title: "Rooting a Renault Carminat Head Unit to Change the Clock"
url: "https://blog.nns.ee/2026/11/02/renault-hack/"
date: "2026-11-04"
topic: "engineering"
tags:
  - "reverse-engineering"
  - "embedded-linux"
  - "automotive"
  - "security"
provider: "gpt-6-luna"
---

# Rooting a Renault Carminat Head Unit to Change the Clock

> Reverse engineering a Renault navigation unit revealed that changing its clock required rooting the system and editing its stored GPS time offset.

## Summary

After discarding an outdated navigation SD card, the author discovered that their Renault Latitude’s TomTom Carminat LIVE unit would not expose clock settings without a legitimate, DRM-protected card. They examined its Linux-based firmware, built a QEMU emulator, and explored several unsuccessful avenues before combining a script parser’s path-traversal file-write flaw with Linux core-dump handling to gain root execution. With access to the internal storage, they found the time offset in a custom settings file and changed it from 180 to 120 minutes.

## Key Insights

- The head unit’s settings menu definition came from the navigation SD card, making a basic clock adjustment dependent on proprietary maps and DRM-protected media.
- The successful exploit combined two limited capabilities: writing printable text to arbitrary paths and triggering an existing binary to crash and produce a core dump.
- The device used GPS time plus a stored local offset, rather than an explicit timezone setting; changing the offset corrected the displayed time.

## Notable Opinions

- The author finds it baffling that TomTom or Renault made access to clock settings depend on having a navigation card.
- The author was surprised by how restrictive the 2011 system’s mount configuration was, despite initially expecting an old Linux device to be easy to hack.

## Highlights

- “I don't want maps. I have a phone that I use for navigation. I just want to change the damn time.”
- The breakthrough was to have the kernel run a shell script through its core-dump handler rather than trying to execute the script directly.
- The final fix was changing the stored local offset from 180 minutes to 120.

