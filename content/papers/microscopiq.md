---
title: MicroScopiQ
description: Paper note on hardware-aware outlier-preserving quantization and why selective protection must still respect deployment efficiency.
tags:
  - paper
  - outliers
  - hardware
---

[@ramachandran2024microscopiq]

**Sources:** [arXiv:2411.05282](https://arxiv.org/abs/2411.05282) · [alphaXiv overview](https://www.alphaxiv.org/overview/2411.05282)

## Core contribution

MicroScopiQ addresses a familiar tension in low-bit compression: preserving outliers can improve accuracy, but naive mixed-precision exceptions often wreck practical execution. The paper’s contribution is a hardware-aware outlier strategy that tries to keep salient values while preserving an efficient deployment path.

## Why this matters for Parameter Golf

Parameter Golf is not just about nominal compression ratio; it is also a systems problem. Methods that look mathematically elegant can fail once metadata, branching, or incompatible execution patterns are accounted for. MicroScopiQ is useful because it forces the question: **how do we preserve what matters without creating a format that is too awkward to be worth it?**

## What to import

- **Outlier handling must be representation-aware.**
- **Systems constraints are part of the compression objective.**
- **Structured exception mechanisms are usually better than arbitrary ones.**

## What not to over-import

The exact hardware assumptions in the paper do not map directly onto this repo’s local loop or official challenge environment. The transferable lesson is not “copy the deployment format,” but “do not ignore deployment structure when inventing special treatment for outliers.”

## Best synthesis links

- Complements [[papers/ptq161|PTQ1.61]] and [[papers/pquant|pQuant]], which also argue that a small subset of structure deserves special treatment.
- Sits naturally beside [[notes/outlier-aware-compression|outlier-aware compression]] and [[notes/decoupled-linear-architecture|decoupled precision]].
- Provides a practical counterweight to [[papers/additive-quantization|AQLM]] and [[papers/cluscomp|ClusComp]], which may achieve stronger compression structure but can raise more format complexity questions.

## Parameter Golf translation

MicroScopiQ suggests that any selective-precision idea should be judged on at least three axes:

1. quality gain
2. byte overhead
3. execution friendliness of the final representation

That triad is especially useful when evaluating whether a proposed outlier path is genuinely better than just widening the cheap path slightly.

## Related

- [[papers/ptq161|PTQ1.61]]
- [[papers/pquant|pQuant]]
- [[papers/quarot|QuaRot]]
- [[papers/cluscomp|ClusComp]]
- [[notes/outlier-aware-compression|Outlier-aware compression]]
- [[notes/decoupled-linear-architecture|Decoupled precision]]
- [[hypotheses/sparse-outliers|Sparse outlier preservation]]
