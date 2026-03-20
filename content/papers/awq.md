---
title: AWQ
description: Paper note on activation-aware weight quantization and the claim that a tiny set of salient channels dominates low-bit error.
tags:
  - paper
  - quantization
  - outliers
---

[@lin2024awq]

**Sources:** [arXiv:2306.00978](https://arxiv.org/abs/2306.00978) · [alphaXiv overview](https://www.alphaxiv.org/overview/2306.00978)

## Core contribution

AWQ argues that not all weights are equally important for low-bit inference and that saliency should be identified through **activation statistics**, not weight magnitude alone. Its practical insight is that protecting only a tiny fraction of salient channels can dramatically reduce quantization error, and that equivalent scaling transformations can preserve those channels without resorting to hardware-unfriendly mixed precision.

## Why this matters for Parameter Golf

AWQ is one of the most directly relevant practical papers for [[hypotheses/sparse-outliers|sparse outlier preservation]]. It provides an actionable answer to a question that recurs across this garden: if only a sliver of the model really needs help, how do we find it and protect it cheaply?

## What to import

- **Saliency is activation-mediated.** Weight magnitude alone can miss what truly matters.
- **A tiny subset can dominate quantization damage.**
- **Equivalent transformations can sometimes rescue important channels without explicit mixed-precision exceptions.**

## What not to over-import

AWQ relies on offline activation statistics and is aimed at practical LLM deployment rather than the exact constraints of this challenge. It does not prove that calibration-style saliency selection will transfer cleanly to every local benchmark or compressed artifact format. Still, its central observation is extremely reusable.

## Best synthesis links

- Grounds [[hypotheses/sparse-outliers|sparse outlier preservation]] with a more deployment-oriented mechanism than [[papers/pquant|pQuant]].
- Connects to [[notes/outlier-aware-compression|outlier-aware compression]] by explaining why the important subset should be found through activations.
- Sits intriguingly beside [[papers/quarot|QuaRot]]: AWQ protects salient channels, whereas QuaRot tries to remove outliers by changing basis.

## Parameter Golf translation

AWQ suggests three useful questions:

- which channels are repeatedly salient under the actual data distribution?
- can they be protected by rescaling or equivalent transformations rather than explicit higher-precision storage?
- when is a tiny calibration-informed intervention more byte-efficient than uniformly improving the whole model?

## Related

- [[papers/pquant|pQuant]]
- [[papers/quarot|QuaRot]]
- [[papers/ptq161|PTQ1.61]]
- [[lanes/quantization-and-outliers|Quantization and outliers]]
- [[notes/outlier-aware-compression|Outlier-aware compression]]
- [[hypotheses/sparse-outliers|Sparse outlier preservation]]
