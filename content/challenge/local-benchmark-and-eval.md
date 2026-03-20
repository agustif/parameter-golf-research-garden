---
title: Local Benchmark vs Official Evaluation
description: What a local proxy can tell us about the Parameter Golf challenge, what it cannot tell us, and how to avoid fooling ourselves.
tags:
  - challenge
  - evaluation
  - benchmarking
---

Any serious Parameter Golf project needs a fast local loop. It also needs discipline about what that loop does and does not prove.

## The basic relationship

A local benchmark is valuable because the official challenge is too expensive and too slow to use as the first filter for every idea.

So the local loop should be treated as a **selection mechanism**, not as the final court of truth.

## What a good local proxy is useful for

A good proxy can help with:

- ranking cheap ideas before investing in more serious runs
- catching obvious regressions in post-export quality
- tracking artifact bytes alongside model quality
- measuring the size of the gap between pre-export and post-export behavior
- identifying which research lane deserves the next round of attention

## What it cannot settle on its own

A local benchmark cannot by itself establish:

- exact leaderboard position
- exact behavior under the official hardware and time budget
- whether a proxy gain survives a stronger training run
- whether an export trick remains competitive at real submission scale
- whether a tokenizer or evaluation-time trick is ultimately worth its full implementation cost

## When local results are more trustworthy

Local signal is more useful when:

- the metric is close to the challenge metric
- the scored path includes the real export and decompression behavior
- artifact bytes are measured rather than guessed
- runtime pressure is visible rather than ignored
- repeated runs preserve the same ordering between candidates

## When local results are easy to over-read

The proxy is most dangerous when:

- pre-quant quality improves but post-roundtrip quality does not
- a method wins only on a tiny validation slice
- bytes are hidden by a temporary or partial export path
- runtime costs are deferred to “later” even though the challenge has a hard cap
- one noisy run is treated as a real research conclusion

## A practical standard

Use the local loop to answer:

- **Is this direction alive or dead?**
- **Is the gain large enough to deserve stronger validation?**
- **Does the artifact path still look healthy?**

Do **not** use it to answer:

- **Have we beaten the public field?**
- **Is this definitely leaderboard-grade?**

## What should graduate from local to challenge-facing attention

A direction deserves escalation when it shows a coherent story across:

- artifact-aware quality
- bytes
- runtime
- repeated evidence rather than a single lucky run

That is the point where it should start being discussed as a real challenge candidate rather than just a local curiosity.

## Related pages

- [[challenge/constraints-and-scoring|Constraints and scoring]]
- [[challenge/history-and-public-runs|History and public runs]]
- [[challenge/leaderboard-reading-guide|How to read the leaderboard and public records]]
- [[challenge/public-research-directions|Public research directions]]
- [[experiments/index|Local experiment history]]
- [[hypotheses/ledger|Hypothesis ledger]]