---
title: Highest-Value Backlink Opportunities
description: Prioritized backlink recommendations for surfacing underlinked, research-critical Parameter Golf pages.
tags:
  - report
  - backlinks
  - audit
  - parameter-golf
---

## Priority 1 — surface the frontier synthesis layer

### Add backlinks to [[frontiers/index|Research Frontiers]] from:
- [[index|Parameter Golf Research Garden]]
- [[graph|Map of content]]
- [[lanes/index|Research lanes]]
- [[hypotheses/ledger|Hypothesis ledger]]
- [[papers/index|Paper index]]

Why this is high-value:
- `frontiers/*` is the strongest existing bridge layer
- adding this route surfaces several cross-lane research theses at once
- this is higher value than sprinkling many small paper-to-paper links

## Priority 2 — route readers into the most important frontier pages

### Backlink to [[frontiers/compression-interfaces-for-shared-depth|Compression Interfaces for Shared Depth]] from:
- [[lanes/recursive-sharing|Recursive and shared-parameter architectures]]
- [[lanes/quantization-and-outliers|Quantization, outliers, and compression-aware training]]
- [[hypotheses/recursive-width-scaling|Recursive width scaling]]
- [[hypotheses/recurrent-wide-architecture|Recurrent wide architecture]]
- [[hypotheses/rmsnorm-scaling|RMSNorm stabilized scaling]]
- [[atlas|Research atlas]]

Why:
- this is the strongest bridge between the current architecture lane and the current compression-robustness lane

### Backlink to [[frontiers/tokenizer-head-co-design|Tokenizer-Head Co-Design Under a Hard Cap]] from:
- [[lanes/tokenizer-and-vocabulary|Tokenizer and vocabulary efficiency]]
- [[lanes/training-economics|Training economics and small-model bottlenecks]]
- [[notes/output-head-budget|The LM Head Is Part of the Compression Problem]]
- [[hypotheses/output-head-compression|Output-Head Compression]]
- [[atlas|Research atlas]]

Why:
- this page names one of the garden's most underconnected but high-upside research seams

### Backlink to [[frontiers/refinement-loops-as-decompression|Refinement Loops as Decompression]] from:
- [[lanes/inference-time-compute|Evaluation-time compute and inference scaling]]
- [[hypotheses/iterative-refinement|Iterative Refinement over Stored Depth]]
- [[hypotheses/recurrent-wide-architecture|Recurrent wide architecture]]
- [[notes/compute-for-storage-exchange|Compute-for-storage exchange]]

Why:
- this is the best current bridge between recurrent structure and test-time compute

## Priority 3 — surface the challenge-history layer

### Add backlinks to [[challenge-history/index|Challenge History]] from:
- [[challenge/index|Parameter Golf challenge]]
- [[challenge/history-and-public-runs|History and Public Runs]]
- [[challenge/leaderboard-reading-guide|How to Read the Leaderboard and Public Records]]
- [[challenge/public-research-directions|Public Research Directions]]
- [[graph|Map of content]]

Why:
- this resolves the current one-way bridge between challenge framing and challenge-history analysis
- it makes public-record interpretation discoverable from the main challenge route

## Priority 4 — connect hypotheses to concrete evidence

### Backlink to [[experiments/rwa-breadth|RWA Breadth Experiment]] from:
- [[hypotheses/recurrent-wide-architecture|Recurrent wide architecture]]
- [[hypotheses/recursive-width-scaling|Recursive width scaling]]
- [[lanes/recursive-sharing|Recursive and shared-parameter architectures]]
- [[atlas|Research atlas]]

Why:
- this creates a visible evidence trail for the recurrent-width lane
- right now the architecture lane reads more theoretical than it needs to

### Backlink to [[hypotheses/unified-ca-architecture|Unified Compression-Aware Architecture]] from:
- [[hypotheses/ledger|Hypothesis ledger]]
- [[atlas|Research atlas]]
- [[frontiers/compression-interfaces-for-shared-depth|Compression Interfaces for Shared Depth]]
- [[lanes/quantization-and-outliers|Quantization, outliers, and compression-aware training]]

Why:
- even if provisional, it is an important synthesis node for combined architecture + compression thinking

## Priority 5 — rescue the orphan idea layer

### Backlink to [[ideas/norm-only-phase-specialization|Norm-Only Phase Specialization]] from:
- [[hypotheses/phase-conditioned-sharing|Phase-Conditioned Sharing]]
- [[notes/shared-depth-needs-light-specialization|Shared Depth Needs Cheap Specialization]]
- [[frontiers/compression-interfaces-for-shared-depth|Compression Interfaces for Shared Depth]]

### Backlink to [[ideas/head-to-depth-budget-swap|Head-to-Depth Budget Swap]] from:
- [[frontiers/tokenizer-head-co-design|Tokenizer-Head Co-Design Under a Hard Cap]]
- [[hypotheses/output-head-compression|Output-Head Compression]]
- [[hypotheses/recursive-width-scaling|Recursive width scaling]]

### Backlink to [[ideas/entropy-weighted-vocabulary-rescue|Entropy-Weighted Vocabulary Rescue]] from:
- [[frontiers/tokenizer-head-co-design|Tokenizer-Head Co-Design Under a Hard Cap]]
- [[hypotheses/output-head-compression|Output-Head Compression]]
- [[hypotheses/sparse-outliers|Sparse Outlier Preservation]]

### Backlink to [[ideas/global-codebook-recursive-backbone|Global Codebook Recursive Backbone]] from:
- [[frontiers/entropy-friendly-model-structure|Entropy-Friendly Model Structure]]
- [[frontiers/byte-allocation-beats-average-bit-width|Byte Allocation Beats Average Bit-Width]]
- [[hypotheses/recursive-width-scaling|Recursive width scaling]]

### Backlink to [[ideas/token-adaptive-recurrent-refinement|Token-Adaptive Recurrent Refinement]] from:
- [[frontiers/refinement-loops-as-decompression|Refinement Loops as Decompression]]
- [[hypotheses/iterative-refinement|Iterative Refinement over Stored Depth]]
- [[lanes/inference-time-compute|Evaluation-time compute and inference scaling]]

Why this entire tier matters:
- the idea layer already contains concrete next experiments
- the lack of backlinks makes the garden weak at converting synthesis into agenda

## Priority 6 — targeted paper rescue

### Backlink to [[papers/bitnet-b158|BitNet b1.58]] from:
- [[lanes/quantization-and-outliers|Quantization, outliers, and compression-aware training]]
- [[challenge/public-research-directions|Public Research Directions]]
- [[atlas|Research atlas]]

Why:
- BitNet is more important to the native-low-bit framing than its current visibility suggests

### Backlink to [[papers/slm-compute-bottlenecks|Computational Bottlenecks of Training SLMs]] from:
- [[challenge/public-research-directions|Public Research Directions]]
- [[notes/output-head-budget|The LM Head Is Part of the Compression Problem]]
- [[lanes/tokenizer-and-vocabulary|Tokenizer and vocabulary efficiency]]

Why:
- it is central to compute-aware interpretation of compact-model tradeoffs, not just a side paper for the training lane

## Summary principle

The best backlinks are the ones that surface:

- hidden synthesis
- hidden agenda pages
- hidden evidence pages
- challenge-history context

They are **not** the ones that merely make the graph denser.