---
title: Normalization Before Projections
description: "Why pre-projection normalization is a recurring pattern in low-bit and compression-aware transformer design." 
tags:
  - note
  - normalization
  - quantization
---

## The pattern

One recurring theme in compact-model papers is that **the projection itself is not always the fragile part** — the fragility often starts with the scale of the inputs reaching it.

When activations swing too widely, low-bit weights or coarse quantizers have to absorb scale variation they were never good at representing. Pre-projection normalization reduces that burden.

## Why this matters in Parameter Golf

The challenge rewards the behavior of the final compressed artifact, not the prettiest full-precision checkpoint. That means any change that narrows the gap between train-time representations and post-compression behavior is unusually valuable.

## Evidence trail

- [[papers/extra-rmsnorm|Extra RMSNorm]] argues that adding an extra RMSNorm before linear layers is enough to stabilize 1.58-bit fine-tuning. [@steinmetz2025extra]
- [[papers/quest|QuEST]] reaches a similar conclusion from a different angle: distribution fitting and stable low-bit dynamics matter as much as raw model size. [@panferov2025quest]
- [[papers/bitnet-b158|BitNet b1.58]] also sits in the same family of ideas, where RMSNorm and constrained projection-friendly representations become central rather than incidental. [@wang2024bitnet158]

## Working takeaway

Pre-projection normalization is best viewed as a **compression interface**:

- it reduces activation outliers
- it makes small or ternary weights easier to optimize
- it composes well with [[notes/recursive-layer-sharing|shared-depth models]] and [[notes/outlier-aware-compression|outlier-aware compression]]

## What to watch for

This pattern can still fail if:

- it adds compute or architectural complexity without helping compressed quality
- it simply masks an optimizer problem that disappears under stronger runs
- it improves pre-quant metrics but not final artifact metrics

## Related

- [[hypotheses/rmsnorm-scaling|RMSNorm stabilized scaling]]
- [[hypotheses/recurrent-wide-architecture|Recurrent wide architecture]]
- [[notes/outlier-aware-compression|Outlier-aware compression]]
- [[lanes/quantization-and-outliers|Quantization and outliers]]
