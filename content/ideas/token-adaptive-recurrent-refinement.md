---
title: Token-Adaptive Recurrent Refinement
description: "Hypothesis that a compact shared-depth model should spend extra inference-time passes only on uncertain positions, turning compute into quality more efficiently than storing more static depth." 
tags:
  - idea
  - hypothesis
  - inference
  - recurrence
---

## Hypothesis

A compact recurrent model may outperform a larger static artifact if it can allocate **extra shared-block passes only to uncertain tokens or positions**, rather than applying the same depth everywhere.

This is stricter than generic [[hypotheses/iterative-refinement|iterative refinement]] because it predicts that **where** extra compute is spent matters as much as **how much** is spent.

## Mechanism sketch

A testable version would use:

- one shared or mostly shared backbone block
- a cheap uncertainty signal such as logit margin, entropy, or residual norm
- one bounded extra refinement pass for only the hardest positions or segments
- hard caps on extra compute so runtime remains challenge-legal

The idea is basically “sparse MoE thinking, but in time instead of parameter count.”

## Why this might work

This page combines evidence that usually lives in different lanes:

- [[papers/inference-scaling-laws|Inference Scaling Laws]] suggests more test-time compute can substitute for some stored capability [@wu2024inferencescaling]
- [[papers/moeut|MoEUT]] suggests sparse extra capacity can make shared-depth models much more competitive [@csordas2024moeut]
- [[papers/slm-compute-bottlenecks|Computational Bottlenecks of Training SLMs]] suggests compact models should care about where compute is actually spent, not just total FLOPs [@ashkboos2024slmbottlenecks]

The new connection is that recurrence provides the reusable block, while uncertainty routing decides where extra passes are worth paying for.

## Evidence threads

- [[lanes/inference-time-compute|Evaluation-time compute and inference scaling]] already frames compute as a substitute for stored bytes.
- [[lanes/recursive-sharing|Recursive and shared-parameter architectures]] provides the natural shared block to reuse.
- [[notes/compute-for-storage-exchange|Compute-for-storage exchange]] makes the budget argument explicit.

## What would falsify it

This idea should lose priority if:

1. simple uniform extra depth beats token-adaptive refinement once wall-clock is controlled
2. uncertainty estimates are too noisy to identify where extra passes help
3. routing logic or masking overhead cancels the compute savings
4. the improvement appears only on cherry-picked examples rather than realistic evaluation mixes

## Why it matters under the 16 MB cap

The main attraction is that it spends **almost no extra bytes**. The artifact stores one compact recurrent core and a tiny routing rule, then buys extra quality with bounded inference-time computation.

If the challenge cap keeps squeezing stored parameters harder than runtime, this kind of targeted compute may become more attractive than another round of clever weight packing.

## Related

- [[hypotheses/iterative-refinement|Iterative refinement over stored depth]]
- [[hypotheses/recurrent-wide-architecture|Recurrent wide architecture]]
- [[lanes/inference-time-compute|Evaluation-time compute and inference scaling]]
- [[lanes/recursive-sharing|Recursive and shared-parameter architectures]]
- [[notes/compute-for-storage-exchange|Compute-for-storage exchange]]
