---
title: "Building a Scalable macOS Datacenter with MacBooks"
url: "https://namespace.so/blog/mac-at-any-scale"
date: "2026-11-04"
topic: "engineering"
tags:
  - "macos-virtualization"
  - "datacenter"
  - "cloud-infrastructure"
  - "ios-development"
  - "distributed-storage"
provider: "gpt-6-luna"
---

# Building a Scalable macOS Datacenter with MacBooks

> Namespace uses custom Mac racks, optimized virtualization, and peer-to-peer image delivery to scale cloud Macs for iOS development.

## Summary

Namespace explains why it deploys MacBooks in datacenters: customers need macOS for iOS development, while supply delays and uneven hardware updates made Mac Minis hard to obtain. Its racks add remote KVMs, 10Gb Ethernet, custom cooling, and careful cabling, while Apple’s Virtualization framework runs isolated macOS instances with policy-controlled networking. To manage enormous Xcode and iOS runtime images, Namespace builds images repeatably, stores sparse and layered disks, distributes data peer-to-peer, and uses APFS cloning to reduce storage. The company is refining its hardware and processes, though Apple’s two-VM-per-host limit and performance costs from software-mediated networking and storage remain constraints.

## Key Insights

- Hardware availability, not just technical suitability, drove Namespace to use MacBooks; Mac Minis were simpler to manage but could take months to arrive.
- Apple’s Virtualization framework limits each host to two macOS VMs, shaping instance sizes and resource allocation.
- Large VM images are made practical through sparse, layered storage, APFS block sharing, and peer-to-peer distribution across the fleet.
- Namespace uses a userspace network stack and packet filtering to isolate untrusted guest workloads, achieving about 4 Gbps upstream per instance.

## Notable Opinions

- The author argues MacBooks were a rational workaround for customer needs and unreliable hardware supply, despite their datacenter drawbacks.
- Namespace prioritizes performance, choosing locally materialized VM disks over network-backed storage despite the latter’s potential to conserve local disk space.

## Highlights

- “The most unreliable cable? HDMI!”
- “The fleet is exponentially flooded.”
- “After all, 4 Gbps is still quite respectable.”

