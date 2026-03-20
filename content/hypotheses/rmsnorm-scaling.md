---
title: RMSNorm Stabilized Scaling
description: "Hypothesis that extra RMSNorm before projections improves post-roundtrip quality by stabilizing low-bit training and export."
tags:
  - hypothesis
  - quantization
  - normalization
---

## Hypothesis

Adding an extra [[notes/normalization-pre-projections|RMSNorm before quantization-sensitive projections]] should improve final compressed quality because it reduces activation-scale volatility before the most fragile low-bit operations. [@steinmetz2025extra]

## Why this is plausible

- [[papers/extra-rmsnorm|Extra RMSNorm]] shows a simple normalization change can make ternary / 1.58-bit training much more stable.
- In a roundtrip-compressed setting, any change that reduces quantization damage is unusually leveraged.
- This hypothesis composes naturally with [[hypotheses/recursive-width-scaling|recursive/shared-parameter models]], where repeated reuse of the same block may make stable feature scales even more valuable.

## What would count as support

- consistent gains in post-roundtrip quality
- reduced sensitivity to learning-rate or clipping choices
- smaller pre-to-post quantization degradation

## What would weaken it

- gains vanish as the model or compression setup becomes more demanding
- normalization helps train loss but not compressed artifact quality
- extra normalization improves only because it changes optimization, not because it is generally low-bit robust

## Related

- [[papers/extra-rmsnorm|Extra RMSNorm]]
- [[lanes/quantization-and-outliers|Quantization and outliers]]
- [[notes/normalization-pre-projections|Normalization before projections]]
- [[hypotheses/recurrent-wide-architecture|Recurrent wide architecture]]
- [[hypotheses/ledger|Hypothesis ledger]]
