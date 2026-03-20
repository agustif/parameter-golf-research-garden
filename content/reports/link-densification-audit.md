---
title: Executive Link-Densification Audit
description: Executive audit of weak connectivity, hidden synthesis layers, and research-value routing gaps in the Parameter Golf knowledge garden.
tags:
  - report
  - audit
  - links
  - parameter-golf
---

## Status note

This audit captured a pre-integration snapshot of the graph. Some top-level routing fixes have since landed, especially around [[frontiers/index|frontiers]], [[challenge-history/index|challenge history]], and [[experiments/index|local experiment history]]. Read the findings as an audit baseline rather than a claim that every issue below is still unresolved.

## Scope

Audited the current knowledge garden structure under `quartz-kb/content` with emphasis on:

- challenge framing
- lanes
- hypotheses
- notes
- papers
- frontiers
- ideas
- experiments
- challenge-history

## Snapshot

- **65 markdown nodes** audited
- **10 orphan nodes** by inbound link count
- **9 actionable orphans** if the root home page is excluded
- **3 hidden research clusters** that are valuable but weakly surfaced:
  - [[frontiers/index|Research Frontiers]]
  - [[challenge-history/index|Challenge History]]
  - the entire `ideas/*` layer

## Main finding

The garden's highest-value link problem is **buried synthesis**, not missing trivia.

Several of the best cross-lane pages already exist, but the main graph does not route readers into them:

1. [[frontiers/index|Research Frontiers]] has no inbound links from the home page, graph page, lane pages, or hypothesis ledger.
2. [[challenge-history/index|Challenge History]] is disconnected from the main `challenge/*` section even though it contains the stronger public-record structure.
3. All five `ideas/*` pages are fully orphaned even though they are concrete, falsifiable research proposals.
4. [[experiments/rwa-breadth|RWA Breadth Experiment]] is orphaned, so the architecture lane has almost no visible evidence trail.
5. [[hypotheses/unified-ca-architecture|Unified Compression-Aware Architecture]] is orphaned despite being a potentially important synthesis node.

## Priority diagnosis

### Priority 1 — surface the existing bridge layer
The most valuable existing bridge pages are:

- [[frontiers/compression-interfaces-for-shared-depth|Compression Interfaces for Shared Depth]]
- [[frontiers/tokenizer-head-co-design|Tokenizer-Head Co-Design Under a Hard Cap]]
- [[frontiers/refinement-loops-as-decompression|Refinement Loops as Decompression]]
- [[frontiers/byte-allocation-beats-average-bit-width|Byte Allocation Beats Average Bit-Width]]

These are exactly the kinds of pages that should connect papers to hypotheses and future experiments, but they are mostly only linked from inside `frontiers/` itself.

### Priority 2 — connect challenge framing to public-record context
The garden currently splits public-history material across:

- [[challenge/history-and-public-runs|History and Public Runs]]
- [[challenge/leaderboard-reading-guide|How to Read the Leaderboard and Public Records]]
- [[challenge-history/index|Challenge History]]

The `challenge-history/*` subtree points back into the main challenge pages, but the reverse routing is missing. The result is a one-way bridge: detailed public-record context exists, but readers entering from the main garden do not naturally discover it.

### Priority 3 — connect hypotheses to evidence and next-step ideas
The garden has strong conceptual material but weak hypothesis-to-evidence routing:

- [[experiments/rwa-breadth|RWA Breadth Experiment]] is not linked from its parent hypotheses
- the `ideas/*` pages are not linked from their natural hypothesis/frontier parents
- [[hypotheses/unified-ca-architecture|Unified Compression-Aware Architecture]] is not integrated into the hypothesis layer

This makes the graph intellectually rich but operationally thinner than it could be.

## Weakly connected concepts that matter most

### 1. Shared depth needs a compression interface
The most important architecture/compression bridge is already written in [[frontiers/compression-interfaces-for-shared-depth|Compression Interfaces for Shared Depth]], but it is under-routed.

Why it matters:
- it joins recurrence, normalization, phase specialization, and quantization robustness
- it sharpens the best current research seam around shared-depth models
- it has direct experiment implications

### 2. Tokenizer work is really head-and-budget work
The garden has the right ingredients:
- [[lanes/tokenizer-and-vocabulary|Tokenizer and vocabulary efficiency]]
- [[notes/output-head-budget|The LM Head Is Part of the Compression Problem]]
- [[hypotheses/output-head-compression|Output-Head Compression]]
- [[frontiers/tokenizer-head-co-design|Tokenizer-Head Co-Design Under a Hard Cap]]

But the frontier page and related idea pages are not surfaced from the main routes, so this seam reads as less central than it really is.

### 3. Evaluation-time refinement as a storage substitute
[[frontiers/refinement-loops-as-decompression|Refinement Loops as Decompression]] and [[ideas/token-adaptive-recurrent-refinement|Token-Adaptive Recurrent Refinement]] define a serious compute-for-bytes seam, but the graph currently understates it.

### 4. Byte allocation as a budget problem, not a bit-width problem
The quantization cluster is reasonably strong, but [[frontiers/byte-allocation-beats-average-bit-width|Byte Allocation Beats Average Bit-Width]] should be treated as a first-class bridge page because it reframes selective precision in challenge-native terms.

## Dead-end or low-yield routing patterns

### [[atlas|Research Atlas]] is a dead-end overview
The atlas is cited from challenge-facing pages, but it does not currently act like a strong router into the rest of the garden. It should be a high-value waypoint, not a cul-de-sac.

### `ideas/*` behaves like a detached notebook
The idea pages are good research seeds, but without inbound links they are effectively private notes rather than garden nodes.

### `experiments/*` lacks an evidence layer
The one current experiment page is disconnected enough that hypotheses do not visibly accumulate evidence.

## Recommended order of repair

1. Surface [[frontiers/index|Research Frontiers]] from major hubs
2. Surface [[challenge-history/index|Challenge History]] from the main challenge entry points
3. Backlink orphan experiment and orphan synthesis nodes into their parent hypotheses
4. Route `ideas/*` from the frontier and hypothesis pages they instantiate
5. Only after that, consider authoring truly new bridge pages

## Bottom line

The garden already contains much of the missing intellectual structure. The next gain comes from **routing the existing best synthesis pages into the main graph**, especially around:

- shared depth × compression interfaces
- tokenizer × LM-head × byte budget co-design
- refinement-as-decompression
- public-record history and strategy families