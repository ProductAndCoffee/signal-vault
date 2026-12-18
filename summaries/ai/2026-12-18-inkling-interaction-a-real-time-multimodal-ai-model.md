---
title: "Inkling Interaction: A Real-Time Multimodal AI Model"
url: "https://thinkingmachines.ai/news/inkling-interaction/"
date: "2026-12-18"
topic: "ai"
tags:
  - "real-time-ai"
  - "multimodal"
  - "ai-agents"
  - "tool-use"
  - "model-release"
provider: "gpt-6-luna"
---

# Inkling Interaction: A Real-Time Multimodal AI Model

> Inkling Interaction combines real-time multimodal conversation with parallel tool use, enabling an AI to act while it listens, watches, and responds.

## Summary

Inkling Interaction is a real-time model designed to follow speech, video, and user activity while deciding when to respond, stay quiet, or take action. Its fork-based parallel decoding lets it run tool calls and multiple backend tasks without pausing the main conversation, supported by upgrades to training, context management, and inference. The company reports strong results across several speech, reasoning, and interaction benchmarks, while acknowledging limitations in proactive tool timing, long chains of dependent actions, low-frame-rate video, and reading unclear text. Access is launching in stages through a US playground for adults and a limited developer API preview, with sessions recorded for safety review but not used for model training.

## Key Insights

- The model treats interaction as an ongoing process, using timing and context to decide when to speak, interject, or remain silent.
- Parallel decoding allows agentic branches to call tools or run backend tasks while the main model continues listening and speaking.
- A backend model can improve performance on difficult multi-step tasks, while standalone mode demonstrates the interaction model’s own capabilities.
- The release has practical limits, including delayed tool calls, difficulty tracking very long dependent workflows, and possible visual text hallucinations.

## Notable Opinions

- The authors argue that interactivity should be built into the model rather than added through external scaffolding.
- They present real-time interaction as a new safety domain that warrants staged access and continued improvement of safeguards.

## Highlights

- The system aims to be “full-duplex not just in speech but in agency itself.”
- In the playground, the model can create a chart, a 3D model, and a web page while continuing the conversation.
- The playground is limited to sessions of up to six minutes, and its created artifacts cannot be exported or downloaded.
- The company says playground sessions may be reviewed for trust and safety, but are not used to train its models.

