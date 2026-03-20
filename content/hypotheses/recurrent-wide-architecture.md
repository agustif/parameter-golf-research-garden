---
title: Recurrent Wide Architecture
description: "Concrete architecture hypothesis: use aggressive depth sharing to buy much more width, then spend leftover bytes on stability and selective precision."
tags:
  - hypothesis
  - architecture
  - recurrence
---

## Hypothesis

A **single wide recurrent block**, or a very small recurrent stack, may use the artifact budget more effectively than many thinner unique layers.

The basic bet is:

- share depth aggressively
- reinvest saved bytes into width
- stabilize the shared block with [[notes/normalization-pre-projections|pre-projection normalization]]
- recover lost specialization with tiny conditioning or adapters
- use [[notes/decoupled-linear-architecture|decoupled precision]] or [[hypotheses/sparse-outliers|outlier preservation]] where the cheap path fails

## Why this is plausible

This is a concrete descendant of [[hypotheses/recursive-width-scaling|recursive width scaling]].

The literature supports each part of the stack:

- [[papers/relaxed-recursive-transformers|Relaxed Recursive Transformers]] suggests deep sharing can work if recurrence is not treated too rigidly. [@bae2024relaxed]
- [[papers/moeut|MoEUT]] suggests recurrent/shared computation becomes stronger when capacity is allocated more intelligently. [@csordas2024moeut]
- [[papers/extra-rmsnorm|Extra RMSNorm]] suggests low-bit stability often depends on how activations are normalized before sensitive projections. [@steinmetz2025extra]
- [[papers/pquant|pQuant]] suggests uniform low-bit treatment wastes quality on the most sensitive parameters. [@zhang2026pquant]

## Concrete design sketch

One family of designs looks like:

- a wide shared transformer block rather than many thinner unique blocks
- repeated application across depth steps
- optional [[hypotheses/phase-conditioned-sharing|phase-conditioned sharing]] so each recurrence step is not forced to behave identically
- selective higher-precision protection for the subset that proves most fragile

This should be viewed as a **compute-for-storage exchange** rather than just a smaller network.

## What has to be true for it to win

1. the wider shared block must outperform the narrower unique-depth baseline after compression
2. repeated reuse must not destabilize training too badly
3. extra width must survive roundtrip export rather than only helping pre-quant metrics
4. any saved bytes must be spent where they matter most
5. cheap specialization must recover enough phase-specific behavior when strict sharing is too rigid

## Main risks

- the shared block may be forced to do too many incompatible jobs
- repeated reuse may amplify optimization instability
- wider activations may worsen outlier behavior unless normalization and precision protection are good enough
- early wins may disappear if the architecture is too fragile at longer horizons

## Related

- [[hypotheses/recursive-width-scaling|Recursive width scaling]]
- [[hypotheses/phase-conditioned-sharing|Phase-conditioned sharing]]
- [[hypotheses/iterative-refinement|Iterative refinement over stored depth]]
- [[notes/recursive-layer-sharing|Recursive layer sharing]]
- [[notes/shared-depth-needs-light-specialization|Shared depth needs cheap specialization]]
- [[notes/outlier-aware-compression|Outlier-aware compression]]
