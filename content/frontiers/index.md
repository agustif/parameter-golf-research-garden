---
title: Research Frontiers
description: Bleeding-edge synthesis pages for the most actionable recent seams in compact-model research for Parameter Golf.
tags:
  - hub
  - frontier
  - synthesis
---

This layer is for **frontier synthesis**, not generic paper summaries. Each note below tries to connect multiple recent papers into a falsifiable claim about where the next non-obvious Parameter Golf gains may come from.

The goal is to answer:

> what research seam looks *underexploited now*, and what concrete prediction would let us kill or promote it quickly?

## How to use this layer

- Start here when [[papers/index|paper notes]] feel too local and [[lanes/index|lane pages]] feel too broad.
- Treat each frontier as a **cross-paper mechanism thesis**.
- Prefer notes that say what would disconfirm the idea, not just why it sounds exciting.

## Highest-leverage seams right now

### 1. [[frontiers/byte-allocation-beats-average-bit-width|Byte allocation beats average bit-width]]
**Why it matters:** the newest low-bit papers increasingly win by deciding *which parameters deserve protection*, not by globally lowering quantization error. This is the strongest bridge from [[papers/pquant|pQuant]], [[papers/ptq161|PTQ1.61]], [[papers/microscopiq|MicroScopiQ]], and [[papers/cluscomp|ClusComp]].

**Best fit with existing graph:** [[lanes/quantization-and-outliers|quantization and outliers]], [[hypotheses/sparse-outliers|sparse outlier preservation]], [[notes/decoupled-linear-architecture|Decoupled precision]].

### 2. [[frontiers/compression-interfaces-for-shared-depth|Compression interfaces for shared depth]]
**Why it matters:** recent recursion papers and recent low-bit-stability papers point at the same hidden problem: repeated blocks become much more viable if their inputs and role shifts are explicitly normalized and lightly conditioned. This is where [[papers/extra-rmsnorm|Extra RMSNorm]], [[papers/quest|QuEST]], [[papers/relaxed-recursive-transformers|Relaxed Recursive Transformers]], [[papers/moeut|MoEUT]], and [[papers/fips|Fine-grained Parameter Sharing]] start to rhyme.

**Best fit with existing graph:** [[lanes/recursive-sharing|recursive sharing]], [[hypotheses/recursive-width-scaling|recursive width scaling]], [[hypotheses/rmsnorm-scaling|RMSNorm stabilized scaling]].

### 3. [[frontiers/tokenizer-head-co-design|Tokenizer-head co-design under a hard cap]]
**Why it matters:** the recent tokenizer papers do **not** say “smaller token count wins.” They say tokenization must be judged jointly with LM-head cost, logits cost, and domain fit. That makes [[papers/retok|ReTok]], [[papers/vocabulary-compression|Vocabulary Compression]], [[papers/tokenizer-evaluation-across-scales|Beyond Text Compression]], and [[papers/plan-early-specialized-slms|Plan Early]] much more relevant than a standard tokenizer discussion would suggest.

**Best fit with existing graph:** [[lanes/tokenizer-and-vocabulary|tokenizer and vocabulary efficiency]], [[lanes/training-economics|training economics]], [[notes/tokenizer-efficiency|Tokenizer efficiency]].

### 4. [[frontiers/entropy-friendly-model-structure|Entropy-friendly model structure]]
**Why it matters:** some compression ideas look good in nominal bit-width and still lose once metadata and final coding are counted. The more interesting seam is whether we can design model structure that a downstream codec naturally likes: repeated bases, clustered values, shared blocks, and low-entropy exception patterns.

**Best fit with existing graph:** [[papers/additive-quantization|Additive Quantization]], [[papers/cluscomp|ClusComp]], [[papers/fips|Fine-grained Parameter Sharing]], [[lanes/quantization-and-outliers|quantization and outliers]], [[lanes/recursive-sharing|recursive sharing]].

### 5. [[frontiers/refinement-loops-as-decompression|Refinement loops as decompression]]
**Why it matters:** [[papers/inference-scaling-laws|Inference Scaling Laws]] and [[papers/plan-early-specialized-slms|Plan Early]] suggest that once storage is the bottleneck, extra evaluation-time compute can act like recovered capacity. For Parameter Golf, the frontier question is whether a compact recurrent model can use bounded extra passes to reconstruct some of the behavior that would otherwise have required more stored weights.

**Best fit with existing graph:** [[lanes/inference-time-compute|evaluation-time compute]], [[hypotheses/recurrent-wide-architecture|recurrent wide architecture]], [[lanes/recursive-sharing|recursive sharing]].

### 6. [[frontiers/rate-distortion-for-artifact-caps|Rate-distortion for artifact caps]]
**Why it matters:** [[papers/radio|Radio]], [[papers/owq|OWQ]], and [[papers/reallm|ReALLM]] all imply that the strongest next wins may come from explicit byte-return accounting rather than nominal low-bit branding. This is the cleanest current bridge between information-theoretic allocation and concrete protected-structure design.

**Best fit with existing graph:** [[lanes/quantization-and-outliers|quantization and outliers]], [[frontiers/byte-allocation-beats-average-bit-width|byte allocation beats average bit-width]], [[frontiers/entropy-friendly-model-structure|entropy-friendly model structure]].

### 7. [[frontiers/learned-weight-codecs-and-compressible-training|Learned weight codecs and compressible training]]
**Why it matters:** the newest papers are starting to move beyond post-hoc low-bit tricks toward optimizer choices, training objectives, and learned weight representations that directly target future compressibility. This is the strongest current bridge from “better quantizer” to “better artifact ontology.”

**Best fit with existing graph:** [[moonshots/index|moonshots]], [[lanes/training-economics|training economics]], [[frontiers/rate-distortion-for-artifact-caps|rate-distortion for artifact caps]].

## Ranking by evidence quality

### Strongest evidence density
1. [[frontiers/byte-allocation-beats-average-bit-width|Byte allocation beats average bit-width]]
2. [[frontiers/learned-weight-codecs-and-compressible-training|Learned weight codecs and compressible training]]
3. [[frontiers/compression-interfaces-for-shared-depth|Compression interfaces for shared depth]]

### Most upside if true
1. [[frontiers/learned-weight-codecs-and-compressible-training|Learned weight codecs and compressible training]]
2. [[frontiers/compression-interfaces-for-shared-depth|Compression interfaces for shared depth]]
3. [[frontiers/refinement-loops-as-decompression|Refinement loops as decompression]]

### Highest risk of overfitting or complexity blow-up
1. [[frontiers/learned-weight-codecs-and-compressible-training|Learned weight codecs and compressible training]]
2. [[frontiers/refinement-loops-as-decompression|Refinement loops as decompression]]
3. [[frontiers/entropy-friendly-model-structure|Entropy-friendly model structure]]

## A useful reading order

1. [[frontiers/byte-allocation-beats-average-bit-width|Byte allocation beats average bit-width]]
2. [[frontiers/rate-distortion-for-artifact-caps|Rate-distortion for artifact caps]]
3. [[frontiers/learned-weight-codecs-and-compressible-training|Learned weight codecs and compressible training]]
4. [[frontiers/compression-interfaces-for-shared-depth|Compression interfaces for shared depth]]
5. [[frontiers/entropy-friendly-model-structure|Entropy-friendly model structure]]
6. [[frontiers/tokenizer-head-co-design|Tokenizer-head co-design under a hard cap]]
7. [[frontiers/refinement-loops-as-decompression|Refinement loops as decompression]]

That order now moves from explicit byte-allocation logic toward learned artifact formats, then on to architectural and compute-for-storage ideas.

## What would count as real progress

A frontier note is doing its job if it helps us say one of the following:

- “this cross-paper thesis predicts a measurable win in [[challenge/local-benchmark-and-eval|our local benchmark]]”
- “this only sounds good until metadata or wall-clock constraints from [[challenge/constraints-and-scoring|the challenge]] are counted”
- “this lane should be split because two mechanisms that looked related are actually in tension”

## Related layers

- [[papers/index|Paper index]]
- [[lanes/index|Research lanes]]
- [[hypotheses/ledger|Hypothesis ledger]]
- [[ideas/index|Research ideas]]
- [[moonshots/index|Moonshots]]
- [[graph|Map of content]]
