---
title: Compression Interfaces for Shared Depth
description: Frontier synthesis on why recursive models may only become compelling once normalization and tiny phase-specific adaptation are treated as part of the compression interface.
tags:
  - frontier
  - recursion
  - normalization
  - synthesis
---

A surprising cross-paper pattern is emerging between two literatures that are often discussed separately:

- low-bit stability papers like [[papers/extra-rmsnorm|Extra RMSNorm]] and [[papers/quest|QuEST]]
- shared-depth papers like [[papers/relaxed-recursive-transformers|Relaxed Recursive Transformers]], [[papers/moeut|MoEUT]], and [[papers/fips|Fine-grained Parameter Sharing]]

They appear to be circling the same deeper problem:

> if one block must serve many roles *and* survive harsh compression, then the model needs a better interface between activations, repeated reuse, and stored weights.

## Why this seam matters now

The basic promise of [[lanes/recursive-sharing|recursive sharing]] is clear: store fewer unique blocks, spend the savings on width, light specialization, or protected precision. But the failure mode is equally clear in [[notes/recursive-layer-sharing|Recursive layer sharing]]: one shared block is forced to play incompatible depth roles.

At the same time, the low-bit papers keep finding that the easiest way to make fragile weights behave is to stabilize what flows into them:

- [[papers/extra-rmsnorm|Extra RMSNorm]] says pre-projection normalization can rescue extremely low-bit fine-tuning. [@steinmetz2025extra]
- [[papers/quest|QuEST]] says distribution fit and backward trust matter because low-bit training is a dynamics problem, not just a storage problem. [@panferov2025quest]
- [[papers/bitnet-b158|BitNet b1.58]] treats constrained linear structure and RMSNorm-like choices as core design, not garnish. [@wang2024bitnet158]

The seam is the interaction: repeated shared blocks likely amplify precisely the scale drift and role drift that low-bit methods hate.

## The central synthesis

A recursive/shared block may need two things at once:

1. **activation discipline** so repeated application does not produce scale chaos
2. **cheap role hints** so the same stored weights can act a little differently at different depths or phases

That suggests a stronger version of [[hypotheses/recursive-width-scaling|recursive width scaling]]:

> shared depth is not mainly limited by lack of capacity; it is limited by lack of a robust compression interface.

The phrase “compression interface” matters here. The relevant question is not only whether the full-precision shared model trains. It is whether the repeated block still behaves after final compression.

## What the papers imply together

### [[papers/extra-rmsnorm|Extra RMSNorm]] + [[papers/relaxed-recursive-transformers|Relaxed Recursive Transformers]]
If pre-projection normalization reduces fragility in low-bit settings, then recursive models may need it even more because the same projections are reused many times. A small mismatch can compound with depth reuse.

### [[papers/quest|QuEST]] + [[papers/moeut|MoEUT]]
QuEST says low-bit robustness depends on forward/backward distribution control. MoEUT says shared-depth models become viable when they get better normalization and sparse extra capacity. Put together: recurrence is not just a parameter-sharing problem; it is a quantization-stability problem.

### [[papers/fips|Fine-grained Parameter Sharing]] + [[papers/relaxed-recursive-transformers|Relaxed Recursive Transformers]]
Both papers weaken the naive “share everything identically” story. They imply that the missing ingredient is often tiny, structured deviation from pure sharing.

## A falsifiable thesis

**Thesis:** recursive models will benefit disproportionately from a combination of pre-projection normalization and tiny phase-specific adaptation, compared with non-shared baselines at the same byte budget.

That means the key interaction is not “recurrence vs no recurrence” in isolation. It is:

- recurrence
- plus normalization that tames repeated reuse
- plus micro-specialization that resolves role conflict

### What would support it

- adding extra RMSNorm helps shared-depth models more than equally sized non-shared models
- tiny per-step scales, gates, or low-rank adapters recover much more quality in shared models than their byte cost would suggest
- the compressed shared model degrades less than expected once these interface pieces are present

### What would falsify it

- shared models still collapse even with explicit normalization and micro-specialization
- benefits appear only before compression, not after
- wider shared blocks plus interface tricks still lose to simply storing more unique depth

## The strongest new idea hiding here

The most interesting direction is not “recursive models with adapters.” It is **phase-conditioned compression interfaces**.

That would treat a recurrent block as a common core with three extremely cheap surrounding structures:

1. pre-projection normalization to keep inputs in range
2. a phase/depth signal to resolve role ambiguity
3. a tiny protected pathway for the few tensors that cannot survive pure sharing

This connects directly to:

- [[hypotheses/rmsnorm-scaling|RMSNorm stabilized scaling]]
- [[hypotheses/recursive-width-scaling|Recursive width scaling]]
- [[hypotheses/recurrent-wide-architecture|Recurrent wide architecture]]
- [[hypotheses/sparse-outliers|Sparse outlier preservation]]

The key prediction is that these mechanisms are **complements**, not competing tweaks.

## Why this seam is better than a generic recursion pitch

A naive recursion pitch says: “depth is free if weights are shared.” The frontier version is stricter:

- depth is only partly free
- repeated reuse creates new instability and specialization problems
- those problems may be solvable with tiny interface structures rather than by abandoning sharing

That is a much more testable and realistic claim.

## Experiments this frontier suggests

1. compare shared-depth vs non-shared models with and without extra pre-projection normalization
2. add tiny phase-conditioned scales or gates and measure post-compression recovery per byte
3. test whether protected precision is especially valuable on the shared block rather than on the whole model
4. measure whether recursive models show steeper sensitivity to activation scale drift than non-shared baselines
5. compare “one shared block + interface” against “more unique thin blocks” at equal final bytes

## Why this could matter a lot for Parameter Golf

If this frontier is right, then the most powerful architecture move may not be storing radically new mechanisms. It may be storing **one stronger repeated mechanism with a smarter interface**.

That is exactly the sort of move a hard artifact cap should reward.

## Related

- [[lanes/recursive-sharing|Recursive and shared-parameter architectures]]
- [[notes/recursive-layer-sharing|Recursive layer sharing]]
- [[notes/normalization-pre-projections|Normalization before projections]]
- [[hypotheses/recursive-width-scaling|Recursive width scaling]]
- [[hypotheses/rmsnorm-scaling|RMSNorm stabilized scaling]]
- [[hypotheses/recurrent-wide-architecture|Recurrent wide architecture]]
