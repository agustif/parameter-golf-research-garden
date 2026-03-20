---
title: OWQ
description: Paper note on preserving a tiny set of outlier-sensitive weight columns in high precision while quantizing the rest of the model aggressively.
tags:
  - paper
  - quantization
  - outliers
  - mixed-precision
---

[@lee2024owq]

**Sources:** [arXiv:2306.02272](https://arxiv.org/abs/2306.02272) · [alphaXiv overview](https://www.alphaxiv.org/overview/2306.02272)

## Core contribution

OWQ identifies a small set of **weak columns**: weight columns whose quantization error matters disproportionately because they are tied to activation outliers. It keeps those columns in higher precision and lets the rest of the dense matrix fall to very low bit-width, then builds fine-tuning around the same protected subset.

## Why this matters for Parameter Golf

This is one of the most directly challenge-native papers in the graph. It says the right answer may be not “protect some whole tensors,” but “protect a tiny structured slice whose byte cost is small and whose damage if quantized is large.”

## What to import

- **Outliers induce structure.** The most important exceptions may cluster by column rather than looking like random isolated weights.
- **Tiny protected subsets can dominate quality.** You do not need much fp16 or higher-precision budget if the ranking is good.
- **Protected structure should stay execution-friendly.** Column-level exceptions are often easier to reason about than arbitrary sparse masks.

## What not to over-import

OWQ is still a post-training quantization result on standard LLMs, not proof that the exact same weak-column ranking survives every training setup or final codec. It also does not imply that every protected subset should be column-based; the durable lesson is the existence of a steep saliency tail.

## Best synthesis links

- Gives concrete structure to [[hypotheses/sparse-outliers|sparse outlier preservation]].
- Strengthens [[frontiers/byte-allocation-beats-average-bit-width|Byte allocation beats average bit-width]] by showing that highly selective protection can beat uniform improvement.
- Complements [[papers/radio|Radio]], which provides the allocation principle, while OWQ supplies a practical protected-object candidate.

## Parameter Golf translation

A good local translation is to test whether the best protected bytes belong in:

- LM-head rows
- projection columns
- a tiny number of channels or scales

rather than in whole tensors. If OWQ-style structure transfers, the right exception path may be much smaller than current coarse passthrough heuristics.

## Related

- [[hypotheses/sparse-outliers|Sparse outlier preservation]]
- [[papers/radio|Radio]]
- [[papers/awq|AWQ]]
- [[papers/pquant|pQuant]]
- [[frontiers/byte-allocation-beats-average-bit-width|Byte allocation beats average bit-width]]
- [[lanes/quantization-and-outliers|Quantization and outliers]]
