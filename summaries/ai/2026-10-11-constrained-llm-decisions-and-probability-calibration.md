---
title: "Constrained LLM Decisions and Probability Calibration"
url: "https://nishtahir.com/build-your-own-decision-model/"
date: "2026-10-11"
topic: "ai"
tags:
  - "language-models"
  - "constrained-decoding"
  - "probability-calibration"
  - "evaluation"
provider: "gpt-6-luna"
---

# Constrained LLM Decisions and Probability Calibration

> Restricting an LLM to fixed answer choices enables fast classification, but its probabilities need calibration to reflect actual accuracy.

## Summary

The article presents a decision-model approach that restricts an LLM's output to a fixed set of choices, allowing it to select an answer from one forward pass rather than generate a sequence of tokens. In tests with Qwen3-1.7B on CommonsenseQA, this method achieved 59.38% accuracy, rising to 62.41% after fine-tuning. However, the model's raw option probabilities were substantially overconfident and did not reliably represent the chance of a correct answer; temperature scaling improved their calibration.

## Key Insights

- Masking the vocabulary to allowed answer tokens enables efficient single-pass selection among fixed options, but does not ensure the selected answer is correct.
- Raw probabilities over answer choices may reflect the model's preference among options rather than the true probability that its answer is correct.
- Temperature scaling can flatten overconfident probability distributions so reported confidence better aligns with observed accuracy.

## Notable Opinions

- The author considers the 1.7B model's CommonsenseQA results respectable and sees modest gains from fine-tuning.
- The author encourages readers to try the provided evaluation, fine-tuning, and calibration workflow with other models.

## Highlights

- The untuned model reached 59.38% accuracy on a 1,221-example CommonsenseQA sample; fine-tuning raised this to 62.41%.
- Before calibration, predictions with 0.90–1.00 confidence were correct only about 70% of the time.
- Temperature scaling with a fitted value of approximately 3.80 brought confidence estimates closer to observed accuracy.

