---
title: "A Mac Hack, AI Agents, and the Limits of Apple’s Walled Garden"
url: "https://stratechery.com/2026/apple-and-a-hackers-future/"
date: "2026-10-05"
topic: "ai"
tags:
  - "ai-agents"
  - "macos-security"
  - "apple"
  - "cybersecurity"
  - "open-source"
provider: "gpt-6-luna"
---

# A Mac Hack, AI Agents, and the Limits of Apple’s Walled Garden

> A Mac screen-sharing exploit exposed security and usability failures, while AI agents are pushing the author toward more open, self-directed computing.

## Summary

The author’s always-on Mac Mini was compromised through a macOS screen-sharing vulnerability exposed on internet-accessible port 5900, but a persistent Claude agent detected suspicious activity, helped investigate the intrusion, and guided cleanup. The incident also highlighted how macOS privacy prompts and confusing automatic-update settings can make a headless Mac difficult to operate securely, even as Apple considers tighter controls on powerful app access. More broadly, the author argues that AI agents let individuals build and control their own software and devices, making Apple’s app-dependent, tightly managed ecosystem feel increasingly restrictive and prompting a move toward Linux for server use.

## Key Insights

- A persistent agent can be a useful security monitor: Claude detected unusual system changes, stopped executing commands, and helped identify and remove malware.
- macOS’s TCC permission prompts are poorly suited to headless agent hosts because they are invisible to software and apply to programs agents create rather than to the agent itself.
- Exposing screen sharing to the internet enabled the attack; the author says remote access should instead rely on a VPN or SSH tunneling, alongside timely security updates.
- As agents can operate across software and create custom tools, browser access and user-built integrations may prove more adaptable than relying on apps and developer-provided APIs.

## Notable Opinions

- Apple’s privacy and access controls can become counterproductive when they obstruct legitimate agent workflows, and the author is wary of Apple tightening those controls further.
- The author finds Apple’s prospective smart-home push unappealing, preferring to control the software layer and build agent-compatible tools rather than depend on Siri and third-party integrations.
- AI agents may turn ordinary users into hackers and make closed ecosystems feel less like protection and more like confinement.

## Highlights

- The Mac Mini’s persistent agent was “my saving grace” during the intrusion: it raised an urgent alert and helped investigate the compromise.
- The author says TCC operates “at the wrong level of abstraction” because it governs agent-created programs instead of giving the agent a coherent permission layer.
- “Apps get in the way”: the author sees agents as a universal interface that could replace the need to navigate a different app for every task.
- The author has already chosen Linux for a new server and says they will never put a Mac in a rack again.

