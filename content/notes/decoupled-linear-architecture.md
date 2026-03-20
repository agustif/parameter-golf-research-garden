---
title: Decoupled Precision
description: "Synthesis note on the recurring idea that a small subset of sensitive parameters deserves better precision than the rest." 
tags:
  - note
  - quantization
  - mixed-precision
---

## Core idea

Extremely low-bit models often fail because they compress *everything* too uniformly. A recurring fix is to preserve a small amount of high-precision capacity for the parameters that matter most.

## Why this keeps showing up

- [[papers/pquant|pQuant]] explicitly frames the problem as parameter democratization and uses a tiny high-precision branch to restore sensitivity structure. [@zhang2026pquant]
- [[papers/cluscomp|ClusComp]] argues that outliers increasingly dominate the difficulty of compressing modern LLMs. [@liao2025cluscomp]
- [[papers/microscopiq|MicroScopiQ]] reaches a similar conclusion from a hardware-aware perspective: outliers need special treatment, but the treatment must still be deployment-friendly. [@ramachandran2024microscopiq]
- [[papers/ptq161|PTQ1.61]] shows that even post-training methods often succeed or fail based on how they isolate and protect salient structure. [@zhao2025ptq161]

## Parameter Golf translation

The important insight is not “use fp16 somewhere.” It is:

- identify where uniform low-bit treatment is most destructive
- spend bytes only there
- keep the majority path extremely cheap

That is the core intuition behind [[hypotheses/sparse-outliers|sparse outlier preservation]].

## Design space

This can show up as:

- sparse residual deltas
- protected rows or tensors
- decoupled branches
- clustering or codebook methods that avoid scalar uniformity

## Related

- [[notes/outlier-aware-compression|Outlier-aware compression]]
- [[lanes/quantization-and-outliers|Quantization and outliers]]
- [[hypotheses/sparse-outliers|Sparse outlier preservation]]
