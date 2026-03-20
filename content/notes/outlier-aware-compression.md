---
title: Outlier-aware Compression
description: "Concept note on why outliers dominate low-bit failure and why most serious compression methods end up treating them specially." 
tags:
  - note
  - quantization
  - outliers
---

## Observation

At moderate precision, uniform quantization can be good enough. At extreme compression, it often stops being the right abstraction.

The problem is not just average error. A small set of outlier values can dominate downstream degradation.

## Evidence across papers

- [[papers/cluscomp|ClusComp]] argues that newer LLMs are getting harder to quantize largely because outliers are becoming more common. [@liao2025cluscomp]
- [[papers/pquant|pQuant]] calls the failure mode parameter democratization: important parameters lose their special status under uniform low-bit treatment. [@zhang2026pquant]
- [[papers/ptq161|PTQ1.61]] and [[papers/microscopiq|MicroScopiQ]] show that post-training low-bit methods also end up needing structured ways to preserve salient channels or outlier values. [@zhao2025ptq161; @ramachandran2024microscopiq]
- [[papers/additive-quantization|Additive Quantization]] and [[papers/cluscomp|ClusComp]] both point toward structured, non-uniform formats when scalar quantization becomes too lossy. [@egiazarian2024aqlm; @liao2025cluscomp]

## Practical lesson

When the budget is extremely tight, the right question is often not “what global bit-width should we use?” but:

> which tiny subset of the model cannot survive the cheap path?

## Related

- [[hypotheses/sparse-outliers|Sparse outlier preservation]]
- [[hypotheses/recurrent-wide-architecture|Recurrent wide architecture]]
- [[notes/decoupled-linear-architecture|Decoupled precision]]
- [[lanes/quantization-and-outliers|Quantization and outliers]]
