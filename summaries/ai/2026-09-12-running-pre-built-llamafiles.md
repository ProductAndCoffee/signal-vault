---
title: "Running Pre-Built Llamafiles"
url: "https://docs.mozilla.ai/llamafile/getting-started/pre-built-llamafiles"
date: "2026-09-12"
topic: "ai"
tags:
  - "llamafile"
  - "local-llm"
  - "model-deployment"
  - "windows"
  - "open-source"
provider: "gpt-6-luna"
---

# Running Pre-Built Llamafiles

> Pre-built llamafiles make local model use convenient, but platform limits and file sizes affect how they can be run.

## Summary

The documentation lists pre-built llamafiles for the latest server and legacy releases, allowing users to run bundled models without first setting them up. Smaller files are generally easier to run on modest computers, and some can work without a GPU. macOS, Linux, and BSD users must grant executable permission with chmod; many examples exceed Windows’ 4 GB executable-size limit, though external weights offer an alternative. Mozilla says the listed models are not endorsements of particular models, licenses, or datasets.

## Key Insights

- Llamafiles bundle models for convenient local use, with file size serving as a rough indicator of how accessible they may be on limited hardware.
- Windows’ 4 GB executable-size limit prevents users from running many of the example files directly; external weights can provide a workaround.
- The listed models and datasets are examples, not Mozilla recommendations or endorsements.

## Notable Opinions

- The documentation emphasizes ease of running smaller models, including on computers without GPUs.
- Mozilla explicitly distances itself from endorsing the models, licenses, or datasets included in the examples.

## Highlights

- A Qwen3.5 0.8B Q8 model is reported to generate about 8 tokens per second on a Raspberry Pi 5.
- The LLaVA llamafile works on Windows because it is 30 MB below the 4 GB executable-size limit.
- macOS, Linux, and BSD users need to run chmod to enable execution before launching a llamafile.

