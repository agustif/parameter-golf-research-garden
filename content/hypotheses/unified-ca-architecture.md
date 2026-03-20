---
title: Unified Compression-Aware Architecture
description: "Synthesis hypothesis that the strongest compact artifacts will combine shared depth, activation discipline, selective precision, and cheap specialization rather than relying on one trick alone." 
tags:
  - hypothesis
  - architecture
  - synthesis
---

## Hypothesis

The best Parameter Golf-style models may not come from one dominant trick. They may come from a **co-designed compact architecture** that combines:

- aggressive sharing of heavy weights
- normalization that keeps repeated low-bit projections stable
- selective precision for the small subset that cannot survive the cheap path
- very light step-specific specialization instead of fully unique depth

## Why this is plausible

Several strong papers point at different pieces of the same stack:

- [[papers/extra-rmsnorm|Extra RMSNorm]] suggests activation discipline before sensitive projections matters disproportionately in low-bit regimes. [@steinmetz2025extra]
- [[papers/relaxed-recursive-transformers|Relaxed Recursive Transformers]] and [[papers/fips|Fine-grained Parameter Sharing]] suggest strict sharing becomes more competitive once it is relaxed intelligently. [@bae2024relaxed; @uyuk2024fips]
- [[papers/pquant|pQuant]] and [[papers/awq|AWQ]] suggest a small sensitive subset deserves special treatment rather than democratic precision. [@zhang2026pquant; @lin2024awq]
- [[papers/moeut|MoEUT]] suggests recurrent/shared compute becomes much more attractive once capacity is allocated non-uniformly. [@csordas2024moeut]

## Architecture sketch

A compact unified design would likely look like:

- one or a few wide shared backbone blocks
- extra RMSNorm or equivalent pre-projection conditioning
- tiny per-step norms, gates, or scales for role-specific behavior
- a protected precision budget reserved for the highest-ROI tensors, rows, or channels

This is deliberately close to the intersection of:

- [[hypotheses/recurrent-wide-architecture|Recurrent wide architecture]]
- [[hypotheses/phase-conditioned-sharing|Phase-conditioned sharing]]
- [[hypotheses/rmsnorm-scaling|RMSNorm stabilized scaling]]
- [[hypotheses/sparse-outliers|Sparse outlier preservation]]

## What would support it

- a co-designed shared-depth model beating simpler single-trick baselines at matched final bytes
- very small specialization parameters recovering a large part of the gap to unique-depth models
- selective precision improving the compressed shared model more than the same bytes spent uniformly
- the whole stack surviving roundtrip export rather than only improving floating-point metrics

## Main risks

- the combined design may be too complex relative to the contest budget
- gains may come from extra hidden capacity rather than true byte efficiency
- the components may interfere, especially if specialization and protected precision target the wrong locations
- the architecture may become hard to train reliably under the real wall-clock limits

## Why it matters

This hypothesis is useful even if it turns out false, because it tests whether the real frontier is **composition** rather than individual technique search.

If true, the challenge may reward a carefully layered compact architecture more than any isolated recurrence, quantization, or tokenizer trick.

## Related

- [[hypotheses/recurrent-wide-architecture|Recurrent wide architecture]]
- [[hypotheses/phase-conditioned-sharing|Phase-conditioned sharing]]
- [[hypotheses/rmsnorm-scaling|RMSNorm stabilized scaling]]
- [[hypotheses/sparse-outliers|Sparse outlier preservation]]
- [[frontiers/compression-interfaces-for-shared-depth|Compression interfaces for shared depth]]
