---
title: Dynamic Layer Tying
description: Paper note on using reinforcement learning during training to decide which transformer layers should share weights and which should remain independent.
tags:
  - paper
  - parameter-sharing
  - recursion
  - training
---

[@hay2024dynamic]

**Sources:** [arXiv:2401.12819](https://arxiv.org/abs/2401.12819) · [alphaXiv overview](https://www.alphaxiv.org/overview/2401.12819)

## Core contribution

Dynamic Layer Tying trains a controller that repeatedly decides whether each layer should remain independent or copy the weights of an earlier layer. The important claim is not just that sharing can work, but that the *pattern of which layers deserve uniqueness* can be discovered during training instead of fixed by hand.

## Why this matters for Parameter Golf

The most interesting implication is that depth uniqueness may be much sparser than we assume. If only a small minority of layers truly need their own parameters, then a hard-cap artifact may benefit more from a learned or adaptive tying pattern than from paying for a fully unique stack.

## What to import

- **Full uniqueness is probably overbought.** Many layers may contribute little that could not be recovered by reuse.
- **The tying pattern is itself an optimization target.** We should not assume equally spaced sharing is optimal.
- **Shared training can regularize.** Reuse is not only a memory trick; it can also improve optimization.

## What not to over-import

The paper trains from scratch with a dynamic controller, which is heavier than the kind of local loop we can iterate quickly. Its exact RL machinery is less likely to transfer than the broader lesson that adaptive sharing patterns may outperform fixed, hand-designed repetition.

## Best synthesis links

- Extends [[papers/albert|ALBERT]] from static sharing toward adaptive sharing.
- Sits upstream of [[papers/relaxed-recursive-transformers|Relaxed Recursive Transformers]], which suggests what to do once strict tying becomes too rigid.
- Strengthens [[lanes/recursive-sharing|recursive and shared-parameter architectures]] by framing tie decisions as search variables rather than architecture constants.

## Parameter Golf translation

A practical translation is to search not only over “shared vs unshared,” but over where uniqueness is most valuable:

- a few untied early layers
- a mostly shared middle trunk
- tiny late-stage specialization

That structure could be cheaper than either a fully unique stack or a brutally uniform recurrent core.

## Related

- [[papers/albert|ALBERT]]
- [[papers/relaxed-recursive-transformers|Relaxed Recursive Transformers]]
- [[papers/universal-transformers|Universal Transformers]]
- [[lanes/recursive-sharing|Recursive and shared-parameter architectures]]
- [[hypotheses/recursive-width-scaling|Recursive width scaling]]
