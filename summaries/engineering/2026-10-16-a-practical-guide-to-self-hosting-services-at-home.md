---
title: "A Practical Guide to Self-Hosting Services at Home"
url: "https://viceconsole.fyi/blog/2026/10/10/what-i-self-host/"
date: "2026-10-16"
topic: "engineering"
tags:
  - "self-hosting"
  - "home-server"
  - "privacy"
  - "podman"
  - "open-source"
provider: "gpt-6-luna"
---

# A Practical Guide to Self-Hosting Services at Home

> A modest Mini PC can run many useful services when simplicity, privacy, and low maintenance guide what you self-host.

## Summary

After replacing streaming services with Jellyfin, the author expanded self-hosting to 28 services for media, photos, budgeting, home automation, backups, and more. The setup runs on a low-cost Mini PC with 16 GB of RAM, with most services kept off the public internet and managed through systemd, using native installations when practical and Podman for more complex applications. The author favors low-resource, straightforward tools and rejects services whose complexity or maintenance burden outweighs their benefits. They retain cloud services where reliability and convenience matter more than self-hosting, such as email and investment tracking.

## Key Insights

- A modest Mini PC can support a broad range of non-AI services when resource use is kept in check through choices such as lower-resolution media and camera streams.
- The author prioritizes limiting exposure: services are accessible only on the local network or through VPN, rather than directly from the public internet.
- Native deployments and single-binary applications are preferred for simpler management, while Podman is used for services with more complex dependencies.
- Self-hosting is selective rather than all-or-nothing; services are rejected when their complexity, reliability risks, or upkeep exceed their practical value.

## Notable Opinions

- Avoiding engagement-driven recommendations and autoplay makes self-hosted media a better fit for the family than commercial streaming services.
- Email is not worth self-hosting because the effort is high and failures could prevent essential communication.
- The author prefers simple, efficient self-hosted projects over stacks that require many containers or ongoing troubleshooting.

## Highlights

- The Mini PC runs 28 services—17 native and 11 in Podman—while using about 7.5 GB of memory.
- Most services are reachable only on the LAN or over VPN; the author does not expose them directly to the public internet.
- Jellyfin offers media access without autoplay, algorithmic recommendations, or the need to manage viewing restrictions across multiple platforms.
- The author’s rule of thumb: if a service needs several supporting containers for a two-person household, a simpler alternative may be preferable.

