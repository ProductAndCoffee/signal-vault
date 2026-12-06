---
title: "SideQuestions: Optimizing Decision Models with Helpful Questions"
url: "https://www.cmpnd.ai/blog/optimizing-decision-models-side-questions.html"
date: "2026-12-03"
topic: "ai"
tags:
  - "decision-models"
  - "dspy"
  - "optimization"
  - "machine-learning"
provider: "gpt-6-luna"
---

# SideQuestions: Optimizing Decision Models with Helpful Questions

> SideQuestions improves decision-model accuracy by generating useful yes/no questions and combining their answers with the model’s original prediction.

## Summary

SideQuestions is a DSPy optimizer for decision models, which return typed probabilistic answers but do not reason through a response like large language models. It uses a reflection LLM to propose helpful yes/no questions, evaluates those questions with the decision model, and fits a small regression model to combine useful answers with the original prediction. In reported tests, it substantially improved accuracy on hotel-review and AI-written-text classification while adding little latency; the approach can also transfer questions between models. The prototype currently supports programs with a single Predict call.

## Key Insights

- On held-out hotel reviews, SideQuestions raised Jev’s accuracy from 57.3% to 79.5%; reported gains also included 78.2% on Beemo output detection and 100% on a Ghostbuster essay set.
- Decision-model caching makes additional questions relatively inexpensive: the hotel-review example roughly doubled cost per call while increasing median latency from 0.06 to 0.07 seconds.
- Side questions discovered on one decision model transferred to others, with results within 1.6 accuracy points of compiling SideQuestions separately for each model.
- The optimizer’s current limitation is that it can optimize only programs consisting of a single Predict call.

## Notable Opinions

- The authors argue that decision models’ distinctive behavior calls for optimizers designed specifically for them, rather than relying only on weight tuning or threshold adjustment.
- The authors describe SideQuestions as a prototype but consider its benchmark results impressive and invite feedback on where it works and how it could improve.

## Highlights

- SideQuestions improves decision models by identifying additional helpful questions rather than changing the models’ weights.
- A reflection LLM proposes questions, the decision model answers them on training examples, and a regression model combines the answers.
- The authors report that ten side questions raised Jev’s hotel-review accuracy from 57% to 80%.

