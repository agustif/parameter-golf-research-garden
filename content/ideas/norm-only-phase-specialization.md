---
title: Norm-Only Phase Specialization
description: "Hypothesis that shared-depth models can recover most layer-role specialization using only per-step RMSNorm and tiny channel gates, with almost no byte cost." 
tags:
  - idea
  - hypothesis
  - recurrence
  - normalization
---

## Hypothesis

A shared-depth transformer may recover much of the benefit of unique layers if the **only step-specific parameters** are:

- per-step RMSNorm gains
- tiny per-step channel gates before the most sensitive projections

and everything else stays shared.

This is more aggressive than [[hypotheses/phase-conditioned-sharing|Phase-conditioned sharing]] because it bets that **norms and gates alone** may capture most of the missing role information.

## Mechanism sketch

A minimal implementation would use:

- one shared attention + MLP block repeated across depth
- step embeddings or step IDs only as inputs to a norm/gate path
- per-step RMSNorm parameters before attention and MLP projections
- optional rank-1 or diagonal channel gates instead of LoRA modules

The key claim is that the cheapest useful specialization might live in **activation geometry**, not in extra weight matrices.

## Why this might work

This idea connects three observations that are usually discussed separately:

- [[papers/extra-rmsnorm|Extra RMSNorm]] suggests low-bit success depends strongly on activation scale control before linear projections [@steinmetz2025extra]
- [[papers/relaxed-recursive-transformers|Relaxed Recursive Transformers]] suggests strict sharing is too rigid, but the recovery path does not need to be large [@bae2024relaxed]
- [[papers/fips|Fine-grained Parameter Sharing]] suggests efficient specialization may come from structured, low-dimensional corrections rather than full unsharing [@uyuk2024fips]

Put together, that suggests the missing ingredient in shared depth may be less “new weights per layer” and more “a cheap way to rotate or rescale features differently by phase.”

## Evidence threads

- [[lanes/recursive-sharing|Recursive and shared-parameter architectures]] already treats light specialization as the key to making recurrence competitive.
- [[lanes/quantization-and-outliers|Quantization and outliers]] implies the best specialization path is one that also improves compression robustness.
- [[notes/normalization-pre-projections|Normalization before projections]] supports the view that tiny scale changes can have outsized low-bit effects.

## What would falsify it

This hypothesis should lose credibility if:

1. norm-and-gate-only recurrence remains far behind even tiny LoRA-based relaxation at the same byte cost
2. the gains appear before compression but disappear after roundtrip export
3. different depth phases need genuine subspace changes that diagonal or norm-only controls cannot express
4. the specialized norms themselves prove fragile under aggressive compression

## Why it matters under the 16 MB cap

Per-step RMSNorm and diagonal gates cost **kilobytes, not megabytes**. If they recover even a modest fraction of the gap between strict sharing and unique layers, they may dominate the storage trade.

This is exactly the kind of mechanism the cap rewards:

- almost no artifact overhead
- clean compatibility with shared-depth trunks
- likely good compressibility because the added parameters are tiny and structured

## Related

- [[hypotheses/phase-conditioned-sharing|Phase-conditioned sharing]]
- [[hypotheses/rmsnorm-scaling|RMSNorm stabilized scaling]]
- [[lanes/recursive-sharing|Recursive and shared-parameter architectures]]
- [[lanes/quantization-and-outliers|Quantization and outliers]]
- [[notes/shared-depth-needs-light-specialization|Shared depth needs cheap specialization]]
