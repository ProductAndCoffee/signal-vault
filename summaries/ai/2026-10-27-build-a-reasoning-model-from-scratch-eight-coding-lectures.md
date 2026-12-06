---
title: "Build a Reasoning Model from Scratch: Eight Coding Lectures"
url: "https://magazine.sebastianraschka.com/p/building-reasoning-models"
date: "2026-10-27"
topic: "ai"
tags:
  - "reasoning-models"
  - "llm-training"
  - "reinforcement-learning"
  - "inference-scaling"
  - "distillation"
provider: "gpt-6-luna"
---

# Build a Reasoning Model from Scratch: Eight Coding Lectures

> An eight-video, 11-hour course teaches how to evaluate and improve a pretrained LLM with inference scaling, RLVR, and distillation.

## Summary

The article introduces eight coding lectures, totaling 11 hours, that accompany the book Build a Reasoning Model (From Scratch) and use a pretrained Qwen3 model to explore reasoning-model techniques in Python and PyTorch. The series progresses from setup, text generation, and MATH-500 evaluation to sampling and self-consistency, answer scoring and refinement, simplified GRPO training with verifiable rewards, and teacher-model distillation. The author also explains that reasoning models serve as capable engines within agent harnesses, which add context management and tool access, and recommends pairing the videos with the book and hands-on experiments.

## Key Insights

- Reasoning capabilities can be developed or improved through inference-time scaling, reinforcement learning with verifiable rewards, and distillation, then evaluated on a benchmark such as MATH-500.
- An agent harness provides context management and tools around a language model; a reasoning model is the engine it may use to handle more challenging tasks.
- Starting with pretrained weights lets learners focus on evaluation and reasoning methods rather than the separate task of pretraining a model.
- The materials are designed to stand alone, though Python and PyTorch familiarity is recommended; early exercises can run on a CPU, while training is more practical on a GPU.

## Notable Opinions

- The author argues that coding implementations are an especially effective way to understand how reasoning models work.
- The author views reasoning models as central to modern AI agents, while noting that an agent can technically use either a conventional LLM or a reasoning model.
- For the deepest learning experience, the author recommends reading each chapter, coding along with its video, and attempting the exercises.

## Highlights

- The eight lectures cover 11 hours of hands-on implementations in Python and PyTorch.
- The curriculum compares self-consistency and other inference-time methods against the extra compute they require.
- The final lectures implement a simplified GRPO training loop and an alternative supervised-distillation approach.

