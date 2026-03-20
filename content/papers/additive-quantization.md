---
title: Extreme Compression via Additive Quantization
description: Paper note on AQLM and why codebook-style additive quantization becomes attractive once scalar low-bit methods start wasting error budget on the wrong directions.
tags:
  - paper
  - compression
  - codebooks
---

[@egiazarian2024aqlm]

**Sources:** [arXiv:2401.06118](https://arxiv.org/abs/2401.06118) · [alphaXiv overview](https://www.alphaxiv.org/overview/2401.06118)

## Core contribution

AQLM argues that once compression becomes extreme, the right question is no longer just “how many bits per weight?” but “what representation family best spends those bits?” Its answer is additive multi-codebook quantization: reconstruct each weight block from a small sum of learned codewords instead of a single scalar code.

## Why this matters for Parameter Golf

This paper is important because it treats sub-3-bit compression as a **different regime**, not merely a harsher version of 4-bit quantization. That matches the Parameter Golf setting, where the artifact cap is tight enough that representation format can matter as much as nominal precision.

## What to import

- **Non-uniform structure can beat scalar uniformity.** When distortion is highly anisotropic, better codebooks can buy more than another global half-bit.
- **Block-level reconstruction is the real object.** The paper implicitly shifts attention from individual weights to compressible local patterns.
- **Compression format is a modeling choice.** If the export format dominates final quality, it belongs in the model-design loop, not only at the end.

## What not to over-import

AQLM is not automatically a drop-in fit for this garden. Codebooks, indices, and block metadata all cost bytes, and some wins in standard inference settings can disappear under a strict artifact budget. The transferable lesson is broader than the literal method: **structured representations may be the right answer once scalar rounding stops behaving well**.

## Best synthesis links

- Reinforces [[lanes/quantization-and-outliers|quantization and outlier handling]] by showing why scalar quantization can become the wrong abstraction.
- Complements [[notes/outlier-aware-compression|outlier-aware compression]]: outliers motivate non-uniform formats, not only exception lists.
- Sits near [[papers/cluscomp|ClusComp]] as a different route to structured compression.
- Offers a contrast with [[papers/pquant|pQuant]]: protect a sensitive subset versus redesign the whole representation.

## Parameter Golf translation

If we borrow the lesson rather than the full method, AQLM argues for asking:

- which tensors deserve non-scalar compression?
- can local block structure be exploited with lower metadata cost than full codebooks?
- when is one more clever representation worth more than one more clever optimizer tweak?

## Related

- [[papers/cluscomp|ClusComp]]
- [[papers/quarot|QuaRot]]
- [[lanes/quantization-and-outliers|Quantization and outliers]]
- [[notes/outlier-aware-compression|Outlier-aware compression]]
- [[hypotheses/sparse-outliers|Sparse outlier preservation]]
