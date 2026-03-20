---
title: Recursive Layer Sharing
description: "Synthesis note on why shared-depth transformer designs are attractive under a hard artifact budget, and where they usually break."
tags:
  - note
  - recursion
  - parameter-sharing
---

## Core idea

A strict artifact cap changes the architecture question from

> “What model is strongest for a given parameter count?”

to

> “What model is strongest for a given number of *stored unique weights*?”

Recursive layer sharing is one of the cleanest responses to that shift.

## What the literature suggests

- [[papers/relaxed-recursive-transformers|Relaxed Recursive Transformers]] shows that pretrained transformers can be compressed into recursive forms and partly recovered with lightweight per-layer LoRA. [@bae2024relaxed]
- [[papers/moeut|MoEUT]] shows that recurrence in depth can become much more competitive once capacity is reallocated intelligently rather than uniformly. [@csordas2024moeut]
- [[papers/fips|Fine-grained Parameter Sharing]] argues that sharing should not be treated as all-or-nothing; more granular sharing patterns can preserve more expressivity. [@uyuk2024fips]

## The compact-LLM interpretation

Recursive sharing is best understood as a **storage conversion**:

- unique layers become repeated computation
- stored depth becomes reusable transformation capacity
- the saved bytes can be reinvested into width, cheap specialization, or selective precision

That is why this note sits near both [[hypotheses/recursive-width-scaling|recursive width scaling]] and [[notes/compute-for-storage-exchange|compute-for-storage exchange]].

## Why this matters for Parameter Golf

If one shared block can play the role of many unique blocks, the saved bytes can be spent on:

- extra width
- more careful quantization or protected precision
- lightweight per-depth adaptation
- perhaps even evaluation-time refinement rather than stored depth

That is the logic behind [[hypotheses/recurrent-wide-architecture|recurrent wide architecture]].

## Typical failure modes

Recursive sharing usually breaks for familiar reasons:

- the shared block is forced to serve too many incompatible functions
- early and late depth steps need different behaviors
- training becomes unstable because the same weights are repeatedly reused
- wider recurrent designs can worsen activation and outlier problems if the compression path is not improved too

This is why shared depth often pairs naturally with:

- [[notes/normalization-pre-projections|pre-projection normalization]]
- [[notes/shared-depth-needs-light-specialization|cheap specialization signals]]
- [[notes/outlier-aware-compression|outlier-aware compression]]

## Better framing

Recursive sharing is not just “smaller depth.” It is a **compute-for-storage exchange**. The model can still execute many transformations; it just stops storing a unique set of weights for every one of them.

## Related

- [[lanes/recursive-sharing|Recursive and shared-parameter architectures]]
- [[hypotheses/recursive-width-scaling|Recursive width scaling]]
- [[hypotheses/phase-conditioned-sharing|Phase-conditioned sharing]]
- [[notes/compute-for-storage-exchange|Compute-for-storage exchange]]
