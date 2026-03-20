---
title: Parameter Golf Research Garden
description: "A linked research garden for the OpenAI Parameter Golf challenge: challenge framing, public record, local experiment history, lanes, hypotheses, frontiers, ideas, and papers." 
tags:
  - hub
  - parameter-golf
---

This Quartz garden is the **research layer** for our [[challenge/index|Parameter Golf]] work.

It separates three things that should not be collapsed together:

- the **public challenge record** in [[challenge-history/index|challenge history]]
- the repository's own **local experiment lineage** in [[experiments/index|local experiment history]]
- the main **conceptual graph** of lanes, hypotheses, frontiers, ideas, and papers

If you are looking for harness, workflow, or editorial material, start in the separate [[meta/index|meta layer]].

## Choose a route

### Core research

- [[challenge/index|Challenge overview]]
- [[challenge-history/index|Challenge history]]
- [[experiments/index|Local experiment history]]
- [[lanes/index|Research lanes]]
- [[hypotheses/ledger|Hypothesis ledger]]
- [[frontiers/index|Research frontiers]]
- [[ideas/index|Research ideas]]
- [[papers/index|Paper index]]
- [[atlas|Research atlas]]
- [[graph|Map of content]]

### Project operations / meta

- [[meta/index|Meta layer]]
- [[reports/index|Reports]]

## Boundary of the main garden

The top-level garden should stay centered on:

- challenge constraints and evaluation framing
- public-record interpretation
- local experiment evidence
- model-design lanes and mechanism tradeoffs
- hypotheses worth testing
- paper synthesis and literature context

Harness rules, benchmark procedure, background execution ideas, and KB editorial planning belong in [[meta/index|meta]].

## Current active questions

- Can [[hypotheses/rmsnorm-scaling|extra RMSNorm before projections]] reliably improve post-roundtrip quality in our local benchmark? [@steinmetz2025extra]
- Can [[hypotheses/sparse-outliers|sparse or decoupled high-precision outlier preservation]] convert artifact headroom into better compressed quality? [@zhang2026pquant]
- Is [[hypotheses/recursive-width-scaling|more aggressive parameter sharing]] the best route to buying width under the 16 MB cap, and does [[hypotheses/recurrent-wide-architecture|a recurrent wide architecture]] make that trade concrete? [@bae2024relaxed; @csordas2024moeut; @uyuk2024fips]
- Are [[lanes/tokenizer-and-vocabulary|tokenizer and vocabulary choices]] underexplored relative to architecture tweaks? [@gu2024retok; @vennam2024vocabcompression; @lotz2025tokenizereval]
- Where does [[lanes/inference-time-compute|evaluation-time compute]] become a better trade than storing more parameters? [@wu2024inferencescaling]

## Recommended reading order

1. [[challenge/constraints-and-scoring|Constraints and scoring]]
2. [[challenge-history/index|Challenge history]]
3. [[experiments/index|Local experiment history]]
4. [[lanes/index|Research lanes]]
5. [[frontiers/index|Research frontiers]]
6. [[hypotheses/ledger|Hypothesis ledger]]
7. [[papers/index|Paper index]]
8. [[ideas/index|Research ideas]]
9. [[moonshots/index|Moonshots]]

## If you need the harness instead

Use the [[meta/index|meta layer]] for:

- benchmark and operating procedure
- background research execution ideas
- Pi/autoresearch extension notes
- editorial planning for the garden itself
