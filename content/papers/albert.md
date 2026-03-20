---
title: ALBERT
description: Paper note on cross-layer parameter sharing and factorized embeddings as two clean ways to reduce stored parameters without simply shrinking hidden capacity.
tags:
  - paper
  - parameter-sharing
  - embeddings
---

[@lan2020albert]

**Sources:** [arXiv:1909.11942](https://arxiv.org/abs/1909.11942) · [alphaXiv overview](https://www.alphaxiv.org/overview/1909.11942)

## Core contribution

ALBERT introduces two especially durable compression ideas:

- **cross-layer parameter sharing**, which reduces duplicated depth parameters
- **factorized embedding parameterization**, which lowers the cost of large vocabularies without shrinking hidden size in the same way

Although the paper is framed around BERT-style pretraining, both ideas remain highly relevant to any setting where stored weights, especially embedding and depth weights, are disproportionately expensive.

## Why this matters for Parameter Golf

ALBERT is one of the cleanest older precedents for the central artifact-cap intuition in this garden: the best way to save parameters is often **not** to make every dimension smaller. Instead, identify which parts of the network are structurally repetitive or over-parameterized and compress those first.

## What to import

- **Depth parameters can be shared much more aggressively than naive design suggests.**
- **Embedding cost deserves separate treatment.** Factorization is often a better lever than blunt vocabulary shrinkage.
- **Stored capacity and representational capacity are not the same thing.**

## What not to over-import

ALBERT is an encoder paper, not a direct recipe for an autoregressive Parameter Golf submission. It does not settle whether the same sharing pattern is optimal for decoder-only language models. Its main value here is conceptual and architectural, not prescriptive.

## Best synthesis links

- Serves as an early precursor to [[papers/relaxed-recursive-transformers|Relaxed Recursive Transformers]] and [[papers/fips|Fine-grained Parameter Sharing]].
- Bridges [[lanes/recursive-sharing|recursive sharing]] with [[lanes/tokenizer-and-vocabulary|tokenizer and vocabulary efficiency]] because it attacks both depth duplication and embedding cost.
- Supports [[notes/recursive-layer-sharing|recursive layer sharing]] and [[notes/tokenizer-efficiency|tokenizer efficiency]] from a parameter-budget perspective.

## Parameter Golf translation

ALBERT suggests two recurring questions:

- are we paying too many bytes for repeated depth-specific weights that could be shared or lightly relaxed?
- are embeddings and output-side matrices being compressed with enough care relative to the trunk?

## Related

- [[papers/universal-transformers|Universal Transformers]]
- [[papers/relaxed-recursive-transformers|Relaxed Recursive Transformers]]
- [[papers/fips|Fine-grained Parameter Sharing]]
- [[papers/vocabulary-compression|Vocabulary Compression for Low-Compute Environments]]
- [[lanes/recursive-sharing|Recursive and shared-parameter architectures]]
- [[lanes/tokenizer-and-vocabulary|Tokenizer and vocabulary efficiency]]
- [[hypotheses/recursive-width-scaling|Recursive width scaling]]
