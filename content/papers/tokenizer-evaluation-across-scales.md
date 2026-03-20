---
title: Beyond Text Compression
description: Paper note on tokenizer evaluation across scales and why compression alone is not enough to rank tokenizers.
tags:
  - paper
  - tokenizer
  - evaluation
---

[@lotz2025tokenizereval]

**Sources:** [arXiv:2506.03101](https://arxiv.org/abs/2506.03101) · [alphaXiv overview](https://www.alphaxiv.org/overview/2506.03101)

## Core contribution

The paper argues that tokenizer quality should not be judged by compression alone. Across scales and especially outside narrow English-only settings, a richer mix of intrinsic metrics predicts downstream performance better. It also suggests that smaller models can often be used to rank tokenizer options, which is a major practical compute saver.

## Why this matters for Parameter Golf

This is one of the most important notes for preventing bad tokenizer research habits. In this challenge, it would be easy to overfocus on sequence compression and ignore whether a tokenizer actually improves downstream efficiency and quality. The paper says that shortcut is often unreliable.

## What to import

- **Compression is necessary but insufficient.**
- **Tokenizer evaluation deserves its own methodology.**
- **Small proxy models can still be informative for ranking tokenizer choices.**

## What not to over-import

The paper does not imply that every intrinsic metric suite is worth the overhead in a fast-moving local loop. The important lesson is epistemic: tokenizer work needs better validation than simple token-count anecdotes.

## Best synthesis links

- Refines [[notes/tokenizer-efficiency|tokenizer efficiency]] by widening the evaluation lens.
- Complements [[papers/retok|ReTok]], which shows that tokenizer replacement can be practical once a good tokenizer is identified.
- Pairs with [[papers/plan-early-specialized-slms|Plan Early]] because early budget-aware design depends on evaluating the right tokenization objective.

## Parameter Golf translation

This paper suggests that tokenizer candidates should be compared on a bundle of questions:

- how much do they shorten sequences?
- what do they do to downstream quality at small scale?
- do their benefits survive the actual scoring metric rather than only token-count summaries?

## Related

- [[papers/retok|ReTok]]
- [[papers/vocabulary-compression|Vocabulary Compression]]
- [[papers/plan-early-specialized-slms|Plan Early]]
- [[lanes/tokenizer-and-vocabulary|Tokenizer and vocabulary efficiency]]
- [[notes/tokenizer-efficiency|Tokenizer efficiency]]
