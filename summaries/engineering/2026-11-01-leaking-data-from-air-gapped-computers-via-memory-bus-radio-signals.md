---
title: "Leaking Data from Air-Gapped Computers via Memory-Bus Radio Signals"
url: "https://arxiv.org/abs/2409.02292"
date: "2026-11-01"
topic: "engineering"
tags:
  - "cybersecurity"
  - "air-gap"
  - "side-channel"
  - "radio-signals"
provider: "gpt-6-luna"
---

# Leaking Data from Air-Gapped Computers via Memory-Bus Radio Signals

> Malware can use memory buses to generate radio signals that leak data from air-gapped computers at up to 1,000 bits per second.

## Summary

The paper describes an attack in which malware on a compromised air-gapped computer generates radio signals from its memory buses to transmit sensitive data. An attacker can capture the signals with software-defined radio hardware and an off-the-shelf antenna, then decode them into binary information. The authors report transmission rates of up to 1,000 bits per second, discuss implementation and evaluation, and propose countermeasures against this out-of-band threat.

## Key Insights

- Physical disconnection from networks does not prevent all information leakage if a compromised computer can emit detectable radio signals.
- The proposed method can encode diverse sensitive data, including files, keystrokes, biometric information, and encryption keys.
- An attacker can receive and decode the transmissions using relatively accessible SDR hardware and an antenna.

## Notable Opinions

- The authors argue that radio emissions generated through memory-bus activity constitute a practical threat to air-gapped systems.
- They contend that dedicated countermeasures are needed to address this out-of-band leakage channel.

## Highlights

- The reported data-leak rate reaches 1,000 bits per second.
- The attack uses software-generated radio signals rather than a direct network connection.

