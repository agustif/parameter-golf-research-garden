---
title: Compute-for-Storage Exchange
description: "Synthesis note on the recurring compact-model idea that repeated computation can substitute for stored parameters."
tags:
  - note
  - architecture
  - inference
---

## Core idea

A hard artifact cap makes **stored parameters** unusually precious. That pushes compact-model design toward mechanisms that can substitute extra computation for extra stored weights.

## Where the exchange appears

This same pattern shows up in several places:

- [[notes/recursive-layer-sharing|shared depth]] turns unique layers into repeated block application
- [[hypotheses/phase-conditioned-sharing|phase-conditioned sharing]] keeps most weights shared while buying only tiny step-specific specialization
- [[hypotheses/iterative-refinement|iterative refinement over stored depth]] spends extra evaluation-time passes instead of storing a larger static artifact

## Why it is attractive

If the model can reuse a strong core computation, then saved bytes can be redirected into:

- width
- selective precision
- a smaller number of more important special-case parameters
- a better tokenizer or output path

The exchange is therefore not only architectural. It reaches into quantization and vocabulary decisions too.

## Why it often fails

Compute is not free. This exchange breaks when:

- repeated passes do not add genuinely new capability
- a shared block lacks enough cheap specialization
- extra compute creates wall-clock costs that overwhelm the benefit
- aggressive recurrence worsens activation or outlier problems more than compression can recover

## Practical takeaway

The right framing is not “reuse is always better.” It is:

> When are a few strong reusable transformations better than many weak stored ones?

That question connects [[lanes/recursive-sharing|recursive sharing]], [[lanes/inference-time-compute|evaluation-time compute]], and [[lanes/quantization-and-outliers|compression-aware robustness]].

## Related

- [[lanes/recursive-sharing|Recursive and shared-parameter architectures]]
- [[lanes/inference-time-compute|Evaluation-time compute and inference scaling]]
- [[hypotheses/recursive-width-scaling|Recursive width scaling]]
- [[hypotheses/iterative-refinement|Iterative refinement over stored depth]]
