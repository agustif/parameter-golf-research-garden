---
title: Paper Index
description: Curated paper trail for Parameter Golf, organized by the levers most likely to matter under a strict artifact cap.
tags:
  - hub
  - papers
---

This index is a **working research shelf** for [[challenge/index|Parameter Golf]], not a comprehensive bibliography. The goal is to keep the papers that most directly sharpen current [[lanes/index|lanes]], [[hypotheses/ledger|hypotheses]], and implementation notes.

## Most central to the current search

- [[papers/extra-rmsnorm|Extra RMSNorm]] — cheap architectural stabilization before low-bit projections; strongest support for [[hypotheses/rmsnorm-scaling|RMSNorm stabilized scaling]] [@steinmetz2025extra]
- [[papers/pquant|pQuant]] — explicit argument that uniform low-bit treatment wastes bytes on the wrong parameters; central to [[hypotheses/sparse-outliers|sparse outlier preservation]] [@zhang2026pquant]
- [[papers/cluscomp|ClusComp]] — clustering and structured reuse as an alternative to scalar uniform quantization [@liao2025cluscomp]
- [[papers/relaxed-recursive-transformers|Relaxed Recursive Transformers]] — strongest direct bridge from standard transformers to recursive/shared-depth models [@bae2024relaxed]
- [[papers/radio|Radio]] — the clearest information-theoretic framing of byte allocation under a hard storage budget [@young2025radio]

## Quantization, outliers, and compression-aware training

- [[papers/extra-rmsnorm|Extra RMSNorm]]
- [[papers/pquant|pQuant]]
- [[papers/quest|QuEST]]
- [[papers/radio|Radio]]
- [[papers/owq|OWQ]]
- [[papers/reallm|ReALLM]]
- [[papers/backslash|BackSlash]]
- [[papers/numuon|NuMuon]]
- [[papers/littlebit|LittleBit]]
- [[papers/neural-weight-compression|Neural Weight Compression]]
- [[papers/additive-quantization|Additive Quantization / AQLM]]
- [[papers/cluscomp|ClusComp]]
- [[papers/ptq161|PTQ1.61]]
- [[papers/microscopiq|MicroScopiQ]]
- [[papers/awq|AWQ]]
- [[papers/quarot|QuaRot]]
- [[papers/bitnet-b158|BitNet b1.58]]
- [[papers/rotational-symmetry-bits-back|Getting Free Bits Back from Rotational Symmetries in LLMs]]

Best read alongside [[lanes/quantization-and-outliers|quantization and outlier handling]], [[notes/outlier-aware-compression|outlier-aware compression]], [[notes/decoupled-linear-architecture|decoupled precision]], and [[notes/normalization-pre-projections|normalization before projections]].

## Recursive sharing, recurrent depth, and parameter reuse

- [[papers/relaxed-recursive-transformers|Relaxed Recursive Transformers]]
- [[papers/dynamic-layer-tying|Dynamic Layer Tying]]
- [[papers/moeut|MoEUT]]
- [[papers/fips|Fine-grained Parameter Sharing]]
- [[papers/universal-transformers|Universal Transformers]]
- [[papers/albert|ALBERT]]
- [[papers/cluscomp|ClusComp]]

Best read alongside [[lanes/recursive-sharing|recursive and shared-parameter architectures]], [[hypotheses/recursive-width-scaling|recursive width scaling]], [[hypotheses/recurrent-wide-architecture|recurrent wide architecture]], and [[notes/recursive-layer-sharing|recursive layer sharing]].

## Tokenizer, vocabulary, and output-head efficiency

- [[papers/retok|ReTok]]
- [[papers/fast-vocabulary-transfer|Fast Vocabulary Transfer]]
- [[papers/vocabulary-compression|Vocabulary Compression for Low-Compute Environments]]
- [[papers/tokenizer-evaluation-across-scales|Beyond Text Compression]]
- [[papers/plan-early-specialized-slms|Plan Early]]
- [[papers/albert|ALBERT]]

This cluster connects most strongly to [[lanes/tokenizer-and-vocabulary|tokenizer and vocabulary efficiency]] and [[notes/tokenizer-efficiency|tokenizer efficiency]].

## Compute budgeting and inference-time tradeoffs

- [[papers/slm-compute-bottlenecks|Computational Bottlenecks of Training SLMs]]
- [[papers/inference-scaling-laws|Inference Scaling Laws]]
- [[papers/plan-early-specialized-slms|Plan Early]]
- [[papers/universal-transformers|Universal Transformers]]
- [[papers/moeut|MoEUT]]

This is the paper trail behind [[lanes/training-economics|training economics]] and [[lanes/inference-time-compute|evaluation-time compute]].

## Useful synthesis paths

- **If you are exploring low-bit stability first:** [[papers/extra-rmsnorm|Extra RMSNorm]] → [[papers/quest|QuEST]] → [[papers/bitnet-b158|BitNet b1.58]]
- **If you are exploring selective precision:** [[papers/pquant|pQuant]] → [[papers/owq|OWQ]] → [[papers/awq|AWQ]] → [[papers/ptq161|PTQ1.61]] → [[papers/microscopiq|MicroScopiQ]]
- **If you are exploring explicit byte-allocation logic:** [[papers/radio|Radio]] → [[papers/owq|OWQ]] → [[papers/reallm|ReALLM]]
- **If you are exploring bleeding-edge artifact-native compression:** [[papers/backslash|BackSlash]] → [[papers/numuon|NuMuon]] → [[papers/neural-weight-compression|Neural Weight Compression]] → [[papers/littlebit|LittleBit]] → [[papers/rotational-symmetry-bits-back|Getting Free Bits Back from Rotational Symmetries in LLMs]]
- **If you are exploring structured non-uniform compression:** [[papers/additive-quantization|AQLM]] → [[papers/cluscomp|ClusComp]] → [[papers/quarot|QuaRot]]
- **If you are exploring shared-depth architectures:** [[papers/universal-transformers|Universal Transformers]] → [[papers/albert|ALBERT]] → [[papers/dynamic-layer-tying|Dynamic Layer Tying]] → [[papers/relaxed-recursive-transformers|Relaxed Recursive Transformers]] → [[papers/moeut|MoEUT]]
- **If you are exploring tokenizer / output-side levers:** [[papers/tokenizer-evaluation-across-scales|Beyond Text Compression]] → [[papers/fast-vocabulary-transfer|Fast Vocabulary Transfer]] → [[papers/retok|ReTok]] → [[papers/vocabulary-compression|Vocabulary Compression]]

## Meta

- [[graph|Map of content]]
- [[hypotheses/ledger|Hypothesis ledger]]
- [[lanes/index|Research lanes]]
- [[frontiers/index|Research frontiers]]
- [[moonshots/index|Moonshots]]
