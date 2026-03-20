---
title: Recursive Width Scaling
description: "Hypothesis that storing fewer unique layers and spending the savings on width or lightweight per-layer adaptation is a better artifact trade than many fully unique blocks."
tags:
  - hypothesis
  - architecture
  - parameter-sharing
---

## Hypothesis

Replacing many unique layers with a smaller recurrent/shared core should free enough artifact budget to increase width, add cheap specialization, or improve protected precision, leading to a better size-quality tradeoff. [@bae2024relaxed; @csordas2024moeut; @uyuk2024fips]

## Why this is plausible

- [[papers/relaxed-recursive-transformers|Relaxed Recursive Transformers]] shows strong pretrained transformers can be converted into recursive ones with modest losses.
- [[papers/moeut|MoEUT]] suggests recurrence in depth can be competitive when paired with better capacity allocation.
- [[papers/fips|Fine-grained Parameter Sharing]] suggests sharing should not be all-or-nothing; structured partial sharing can preserve expressivity.

## The core exchange

This is not just “make the network smaller.” It is a specific exchange:

- store fewer unique blocks
- reuse them more times
- spend saved bytes on whichever margin matters most

Possible places to reinvest the savings:

- more width in the shared block
- [[hypotheses/phase-conditioned-sharing|phase-conditioned sharing]]
- [[hypotheses/sparse-outliers|selective precision or sparse outlier protection]]
- larger or better-conditioned attention/MLP sublayers

## Variants worth distinguishing

- strict full block sharing
- sharing with per-layer scales or LoRA-like relaxation
- MLP-heavy sharing before attention-heavy sharing
- few-block recurrence rather than single-block recurrence

## What must be true for it to win

1. the saved bytes must be reinvested into something more valuable than unique depth
2. repeated reuse must not collapse specialization
3. post-compression quality must improve, not only pre-export behavior
4. the compute overhead of reuse must remain worthwhile

## Concrete descendants

- [[hypotheses/recurrent-wide-architecture|Recurrent wide architecture]]
- [[hypotheses/phase-conditioned-sharing|Phase-conditioned sharing]]
- possible pairing with [[hypotheses/iterative-refinement|iterative refinement over stored depth]]

## Related

- [[lanes/recursive-sharing|Recursive and shared-parameter architectures]]
- [[notes/recursive-layer-sharing|Recursive layer sharing]]
- [[notes/compute-for-storage-exchange|Compute-for-storage exchange]]
- [[notes/shared-depth-needs-light-specialization|Shared depth needs cheap specialization]]
- [[hypotheses/ledger|Hypothesis ledger]]
