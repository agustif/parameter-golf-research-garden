---
title: Local Experiment History
description: "Internal research lineage for this repository: local benchmark phases, turning points, kept wins, and failed directions beyond the thin public challenge record." 
tags:
  - hub
  - experiments
  - local-history
---

This section tracks the **local experiment history of this repository**, which is much richer than the thin publicly visible challenge record.

That distinction matters.

- [[challenge-history/index|Challenge history]] is about the **public record**.
- [[experiments/index|Local experiment history]] is about **our own benchmark lineage**, as seen in git commits, autoresearch logs, and kept/discarded local runs.

## Why this section exists

The public challenge record currently exposes only a small number of runs. But locally, the project has already explored:

- benchmark schedule shaping
- artifact-path observability
- compression-aware export tuning
- optimizer smoothing and clipping
- architectural ideas such as [[hypotheses/recurrent-wide-architecture|recurrent wide architecture]]
- AlphaXiv-driven ideas such as [[hypotheses/rmsnorm-scaling|extra RMSNorm before projections]]

Without a local-history layer, the garden underreports what has already been tried.

## Start here

- [[experiments/local-research-lineage|Local research lineage]]
- [[experiments/kept-runs-and-turning-points|Kept runs and turning points]]
- [[experiments/dead-ends-and-failed-directions|Dead ends and failed directions]]
- [[experiments/rwa-breadth|RWA breadth experiment]]

## What belongs here

Use this section for:

- local experiment chronology
- major turning points from git and `autoresearch.jsonl`
- concrete experiment records
- notable dead ends that should not be rediscovered blindly

Use [[challenge-history/index|challenge history]] instead for:

- public runs
- publicly visible strategy archetypes
- public-record interpretation

## Related

- [[challenge-history/index|Challenge history]]
- [[challenge/local-benchmark-and-eval|Local benchmark vs official evaluation]]
- [[hypotheses/ledger|Hypothesis ledger]]
- [[atlas|Research atlas]]
