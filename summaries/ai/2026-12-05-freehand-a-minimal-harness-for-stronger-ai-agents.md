---
title: "Freehand: A Minimal Harness for Stronger AI Agents"
url: "https://microsoft.github.io/FreeHand/"
date: "2026-12-05"
topic: "ai"
tags:
  - "ai-agents"
  - "agent-harness"
  - "llm-evaluation"
  - "benchmarking"
provider: "gpt-6-luna"
---

# Freehand: A Minimal Harness for Stronger AI Agents

> Freehand gives frontier models a shell, editable memory, and control over execution, outperforming preset-heavy harnesses across tested tasks.

## Summary

The article introduces Freehand, an agent harness that provides a short runtime description, a bash interface, editable conversation history, and a usage meter, while leaving workflow, tool creation, command timeouts, and memory management to the model. Across five domains and three frontier model families, it outscored each model’s first-party harness in all 11 settings, averaging 5.1 points higher at 49% lower cost, and was faster on average. Examples show how scripting, selective file search, and model-chosen timeouts reduced calls and expense; however, first-party harnesses still performed better with lower-tier models.

## Key Insights

- Prescribed workflows and fixed tool or memory policies can constrain frontier models by preventing them from adapting decisions to task-specific evidence.
- Freehand’s flexible shell and self-managed context enabled higher scores, lower costs, and faster execution than the tested first-party harnesses.
- Harness design appears dependent on model capability: presets help weaker models, while stronger models benefit from greater autonomy.

## Notable Opinions

- The authors argue that the Bitter Lesson applies to agent harnesses: hand-built constraints that help initially can be outgrown by more general model capabilities.
- They contend that as models improve, the best harness is the one that makes the fewest decisions on the model’s behalf.

## Highlights

- “Give the model a shell, its own memory, and a meter—and let it decide everything else.”
- Freehand beat the first-party harnesses in all 11 frontier-model settings, with 5.1 points higher average scores and 49% lower average cost.
- In the tested lower-tier models, first-party harnesses still led Freehand by 5.1 to 6.7 points.

