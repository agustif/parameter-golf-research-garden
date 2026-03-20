---
title: Hypothesis Ledger
description: "Current working hypotheses for Parameter Golf, with status, rationale, and lane placement."
tags:
  - hub
  - hypotheses
---

This page tracks the working hypotheses that deserve repeated attention in the compact-LLM conceptual graph.

## Current lane balance

The graph now has three especially important clusters:

1. [[lanes/quantization-and-outliers|compression-aware robustness]] for closing the train-to-artifact gap
2. [[lanes/recursive-sharing|shared-depth architectures]] for trading storage into reusable computation
3. [[lanes/tokenizer-and-vocabulary|tokenizer, vocabulary, and LM-head efficiency]] for treating the output path as part of the budget

[[lanes/inference-time-compute|Evaluation-time compute]] remains a strategic overlay on top of compact recurrent designs rather than a fully separate world.

## Current hypotheses

### [[hypotheses/rmsnorm-scaling|RMSNorm stabilized scaling]]
- **Status:** active / plausible
- **Lane:** [[lanes/quantization-and-outliers|Quantization and outliers]]
- **Thesis:** extra normalization before fragile projections reduces activation-scale volatility and improves post-roundtrip quality.
- **Best companions:** [[hypotheses/recursive-width-scaling|recursive width scaling]], [[hypotheses/sparse-outliers|sparse outlier preservation]]

### [[hypotheses/sparse-outliers|Sparse outlier preservation]]
- **Status:** active / unresolved but central
- **Lane:** [[lanes/quantization-and-outliers|Quantization and outliers]]
- **Thesis:** a tiny protected subset of sensitive parameters can buy much more quality than spending the same bytes uniformly.
- **Best companions:** [[hypotheses/rmsnorm-scaling|RMSNorm stabilized scaling]], [[hypotheses/output-head-compression|output-head compression]]

### [[hypotheses/recursive-width-scaling|Recursive width scaling]]
- **Status:** active / high-upside architecture bet
- **Lane:** [[lanes/recursive-sharing|Recursive and shared-parameter architectures]]
- **Thesis:** storing fewer unique blocks and using the savings for width or lightweight adaptation may dominate many-unique-layer baselines.
- **Concrete descendants:** [[hypotheses/recurrent-wide-architecture|Recurrent wide architecture]], [[hypotheses/phase-conditioned-sharing|Phase-conditioned sharing]]

### [[hypotheses/recurrent-wide-architecture|Recurrent wide architecture]]
- **Status:** active / concrete architecture sketch
- **Lane:** [[lanes/recursive-sharing|Recursive and shared-parameter architectures]]
- **Thesis:** one or a few wide shared blocks may use the artifact budget better than many thinner unique layers.
- **Best companions:** [[hypotheses/rmsnorm-scaling|RMSNorm stabilized scaling]], [[hypotheses/sparse-outliers|sparse outlier preservation]]

### [[hypotheses/phase-conditioned-sharing|Phase-conditioned sharing]]
- **Status:** active / conceptual bridge hypothesis
- **Lane:** [[lanes/recursive-sharing|Recursive and shared-parameter architectures]]
- **Thesis:** tiny per-depth conditioning may recover much of the specialization lost by strict sharing at far lower byte cost than fully unique layers.
- **Best companions:** [[hypotheses/recursive-width-scaling|Recursive width scaling]], [[hypotheses/iterative-refinement|iterative refinement over stored depth]]

### [[hypotheses/output-head-compression|Output-head compression]]
- **Status:** active / underexplored
- **Lane:** [[lanes/tokenizer-and-vocabulary|Tokenizer and vocabulary efficiency]]
- **Thesis:** the LM head and vocabulary path may dominate the compact-model budget enough that compressing or restructuring them beats modest backbone tweaks.
- **Best companions:** [[hypotheses/sparse-outliers|sparse outlier preservation]], [[hypotheses/iterative-refinement|iterative refinement over stored depth]]

### [[hypotheses/iterative-refinement|Iterative refinement over stored depth]]
- **Status:** exploratory / strategically important
- **Lane:** [[lanes/inference-time-compute|Evaluation-time compute and inference scaling]]
- **Thesis:** a smaller recurrent model that spends bounded extra compute at evaluation may outperform a larger static artifact under the same storage cap.
- **Best companions:** [[hypotheses/recurrent-wide-architecture|Recurrent wide architecture]], [[hypotheses/phase-conditioned-sharing|Phase-conditioned sharing]]

## Near-term ranking by conceptual leverage

1. [[hypotheses/rmsnorm-scaling|RMSNorm stabilized scaling]]
2. [[hypotheses/sparse-outliers|Sparse outlier preservation]]
3. [[hypotheses/recursive-width-scaling|Recursive width scaling]]
4. [[hypotheses/output-head-compression|Output-head compression]]
5. [[hypotheses/phase-conditioned-sharing|Phase-conditioned sharing]]
6. [[hypotheses/iterative-refinement|Iterative refinement over stored depth]]

## Cross-lane questions

- when does architecture beat compression-side robustness work?
- how often is the LM head the hidden bottleneck in a compact model?
- what is the cheapest form of specialization that keeps shared-depth models expressive?
- when does extra evaluation-time compute beat extra stored parameters?
- which improvements survive once the whole artifact, including vocab-dependent pieces, is compressed?

## Related maps

- [[lanes/index|Research lanes]]
- [[papers/index|Paper index]]
- [[graph|Map of content]]
