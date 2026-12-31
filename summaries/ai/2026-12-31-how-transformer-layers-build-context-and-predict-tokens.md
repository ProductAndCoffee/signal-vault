---
title: "How Transformer Layers Build Context and Predict Tokens"
url: "https://www.jonathanlhuang.com/llms/"
date: "2026-12-31"
topic: "ai"
tags:
  - "transformers"
  - "attention"
  - "language-models"
  - "neural-networks"
provider: "gpt-6-luna"
---

# How Transformer Layers Build Context and Predict Tokens

> Transformer layers use attention and MLPs to build contextual token representations, which are converted into probabilities for predicting the next token.

## Summary

Transformer layers update token embeddings through attention, which shares relevant information between tokens, and an MLP, which processes each token independently; residual connections preserve and accumulate information across layers. Attention uses learned queries, keys, and values, with RoPE adding positional information, causal masking blocking future tokens, and softmax turning scores into weights. After multiple layers, an unembedding matrix converts the final representations into next-token probabilities. The article also connects this process to hallucinations, tokenization limits, compression, prompt placement, and ongoing research into what residual streams encode.

## Key Insights

- Attention lets each token incorporate information from earlier tokens according to learned relevance scores, while causal masking prevents access to future tokens.
- MLPs apply learned projections and nonlinear activation functions to each token representation, adding computational capacity beyond attention.
- Residual connections let successive layers read from and add to a shared stream of representations, accumulating contextual information.
- Next-token probabilities come from projecting final hidden representations into vocabulary-sized logits and applying softmax.

## Notable Opinions

- The article presents LLMs as compression-like systems that learn patterns from text in their weights, while noting they cannot necessarily reconstruct their training data.
- Repeating an instruction at the end of a prompt can improve performance because the model can then process that instruction with the preceding article in context.

## Highlights

- “Attention allows information to move between tokens;” the MLP “processes information within a token independently.”
- Causal masking ensures each token can attend only to itself and tokens before it.
- A model can choose the most likely next token and still produce an incorrect answer.
- Researchers have found interpretable features in the residual stream, though how models represent knowledge remains an active research area.

