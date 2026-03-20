---
title: Recursive and Shared-Parameter Architectures
description: Why parameter sharing may be the cleanest way to buy width, extra compute, or light specialization under a hard artifact cap.
tags:
  - lane
  - architecture
  - parameter-sharing
---

This lane asks whether the best way to spend the artifact budget is to store **fewer unique blocks** and reuse them across depth, phases, or refinement steps.

## Core question

If stored bytes are the real bottleneck, should a compact LLM prefer:

- many unique thin layers, or
- a small number of stronger shared layers plus repeated application and cheap conditioning?

Parameter Golf makes that trade unusually central.

## Why it matters

Depth is expensive when every layer is unique. Sharing turns depth into a partly recomputed resource.

That can free bytes for:

- extra width in the shared block
- small per-step scales, gates, or adapters
- selective higher precision for fragile subsets
- more deliberate use of evaluation-time compute

This is the main logic behind [[hypotheses/recursive-width-scaling|recursive width scaling]] and [[hypotheses/recurrent-wide-architecture|recurrent wide architecture]].

## Central papers

- [[papers/relaxed-recursive-transformers|Relaxed Recursive Transformers]] [@bae2024relaxed]
- [[papers/moeut|MoEUT]] [@csordas2024moeut]
- [[papers/fips|Fine-grained Parameter Sharing]] [@uyuk2024fips]
- [[papers/cluscomp|ClusComp]] [@liao2025cluscomp]

## Important sub-mechanisms

### 1. Strict recurrence
Reuse one block many times and treat depth as repeated computation.

### 2. Relaxed sharing
Share most weights, but allow tiny per-depth adjustments such as scales, gates, or LoRA-like adapters.

### 3. Selective unsharing
Keep only the most role-specific tensors unique while sharing the rest.

### 4. Shared depth plus width
Spend saved bytes on a stronger recurrent block instead of on more unique stages.

## Why shared depth often pairs with other lanes

Shared blocks become more plausible when combined with:

- [[notes/normalization-pre-projections|pre-projection normalization]] to stabilize repeated reuse
- [[hypotheses/sparse-outliers|sparse outlier preservation]] so the most fragile weights are not forced through the cheapest path
- [[hypotheses/iterative-refinement|iterative refinement over stored depth]] when the same block can serve both depth and test-time refinement roles

## Main risks

- shared blocks can lose layer specialization
- repeated reuse may amplify optimization pathologies
- attention and MLP sublayers may want different sharing granularity
- wider recurrent blocks can create harder outlier problems unless the compression path improves too

## Most useful next hypotheses

- [[hypotheses/recursive-width-scaling|Recursive width scaling]]
- [[hypotheses/recurrent-wide-architecture|Recurrent wide architecture]]
- [[hypotheses/phase-conditioned-sharing|Phase-conditioned sharing]]
- interaction with [[hypotheses/rmsnorm-scaling|RMSNorm stabilized scaling]]
- interaction with [[hypotheses/sparse-outliers|sparse outlier preservation]]

## Related synthesis

- [[notes/recursive-layer-sharing|Recursive layer sharing]]
- [[notes/compute-for-storage-exchange|Compute-for-storage exchange]]
- [[notes/shared-depth-needs-light-specialization|Shared depth needs cheap specialization]]
