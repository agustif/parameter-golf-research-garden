---
title: Training Economics and Small-Model Bottlenecks
description: The lane for understanding what actually dominates cost and learning dynamics when training compact language models.
tags:
  - lane
  - training
  - efficiency
---

Small models do not simply behave like scaled-down frontier models. Different bottlenecks appear earlier, and some modeling choices mainly matter because of what they do to those bottlenecks.

## Core question

Which parts of a compact LLM are actually expensive enough to reshape the best design choice?

In this regime, the answer may be:

- logits and vocabulary handling
- sequence length
- recurrent reuse of the same block
- width allocation inside a shared model
- stabilization steps required by aggressive compression

## Central papers

- [[papers/slm-compute-bottlenecks|Computational Bottlenecks of Training SLMs]] [@ashkboos2024slmbottlenecks]
- [[papers/plan-early-specialized-slms|Plan Early]] [@grangier2024planearly]
- [[papers/vocabulary-compression|Vocabulary Compression for Low-Compute Environments]] [@vennam2024vocabcompression]

## Main takeaways for compact LLM design

- attention efficiency matters earlier than many people expect [@ashkboos2024slmbottlenecks]
- logits and vocabulary handling can become a first-order systems and modeling problem [@vennam2024vocabcompression]
- a design that looks small on paper may still waste compute if it creates too many tokens or too expensive an output path
- recurrent or shared-depth designs are appealing partly because they shift the budget from stored depth toward reusable computation

## Why this lane matters conceptually

This lane is not just about speed. It helps explain why some ideas become more attractive under a compact-model budget:

- [[hypotheses/output-head-compression|output-head compression]] because vocab costs appear early
- [[hypotheses/recursive-width-scaling|recursive width scaling]] because reused depth can be better than storing many unique thin layers
- [[hypotheses/iterative-refinement|iterative refinement over stored depth]] because extra compute may be cheaper than extra bytes

## Questions worth keeping connected

- when is sequence reduction better than parameter reduction?
- how often is the LM head the hidden bottleneck in a “small” model?
- when does recurrent reuse save bytes without creating too much extra compute?
- which stabilization methods are worth their overhead because they improve compression enough?

## Related

- [[lanes/tokenizer-and-vocabulary|Tokenizer and vocabulary efficiency]]
- [[lanes/recursive-sharing|Recursive and shared-parameter architectures]]
- [[notes/output-head-budget|The LM head is part of the compression problem]]
- [[notes/compute-for-storage-exchange|Compute-for-storage exchange]]
