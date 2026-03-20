---
title: Tokenizer Efficiency
description: "Concept note on why tokenization changes not just sequence length but the whole byte/compute story of compact language models."
tags:
  - note
  - tokenizer
  - efficiency
---

## The mistake to avoid

Tokenizer work is easy to treat as preprocessing. In compact-model settings it is part of the core systems design.

## Why it matters here

A tokenizer changes:

- sequence length
- output-layer structure
- training throughput
- evaluation-time cost
- sometimes the artifact budget itself

That makes it a first-class Parameter Golf lever rather than a cosmetic one.

## The key tension

A tokenizer can help in one place while hurting in another:

- larger vocabularies can reduce token count
- smaller vocabularies can make the output path cheaper
- domain-targeted vocabularies can act like cheap model capacity
- poorly matched vocabularies can waste both compute and bytes

So the question is not “which tokenizer compresses text best?” but “which tokenizer gives the best full-model tradeoff?”

## Evidence trail

- [[papers/retok|ReTok]] shows tokenizer replacement can yield meaningful efficiency gains without retraining the whole model. [@gu2024retok]
- [[papers/tokenizer-evaluation-across-scales|Beyond Text Compression]] shows compression alone is not enough to judge tokenizer quality, especially outside easy English-only settings. [@lotz2025tokenizereval]
- [[papers/vocabulary-compression|Vocabulary Compression for Low-Compute Environments]] shows the logits side can become a major memory and throughput bottleneck. [@vennam2024vocabcompression]

## Working takeaway

Tokenizers are coupled to the backbone through the LM head. That means tokenizer choice should be evaluated together with:

- [[notes/output-head-budget|output-head cost]]
- [[hypotheses/output-head-compression|LM-head compression ideas]]
- [[lanes/training-economics|small-model bottlenecks]]

## Related

- [[lanes/tokenizer-and-vocabulary|Tokenizer and vocabulary efficiency]]
- [[notes/output-head-budget|The LM head is part of the compression problem]]
- [[hypotheses/output-head-compression|Output-head compression]]
