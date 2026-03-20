---
title: Sparse Outlier Preservation
description: "Hypothesis that protecting a tiny subset of highly sensitive parameters buys disproportionately large quality gains under a strict artifact cap." 
tags:
  - hypothesis
  - quantization
  - outliers
---

## Hypothesis

A small, explicitly protected set of high-error or high-sensitivity parameters should buy a disproportionately large improvement in compressed quality relative to its byte cost. [@zhang2026pquant; @liao2025cluscomp]

## Why this is plausible

- [[papers/pquant|pQuant]] argues that extremely low-bit models fail when all parameters are treated too uniformly.
- [[papers/cluscomp|ClusComp]] shows outliers increasingly dominate quantization difficulty in newer LLMs.
- Our challenge has hard storage limits but often some residual headroom, making a tiny high-precision side channel attractive.

## Candidate implementations

- sparse fp16 residuals for the largest quantization errors
- mixed-precision protection for selected tensors or rows
- decoupled branch designs that keep most weights cheap but preserve a small sensitive subset

## Risks

- metadata overhead overwhelms the actual gain
- protected weights help nominal loss but not final artifact score
- selection heuristics overfit to a narrow data or model regime

## Related

- [[papers/pquant|pQuant]]
- [[papers/cluscomp|ClusComp]]
- [[lanes/quantization-and-outliers|Quantization and outliers]]
- [[hypotheses/output-head-compression|Output-head compression]]
- [[hypotheses/ledger|Hypothesis ledger]]
