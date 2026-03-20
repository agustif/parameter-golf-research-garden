---
title: Shared Depth Needs Cheap Specialization
description: "Synthesis note on why recurrent transformers often need tiny phase-specific signals instead of perfectly identical behavior at every depth."
tags:
  - note
  - recursion
  - architecture
---

## Core idea

The main weakness of strict layer sharing is not that reuse is wrong. It is that different depth positions often want **different roles**.

A recurrent transformer therefore often needs a small amount of depth-specific behavior even if most weights remain shared.

## Why this matters

Without some role signal, the shared block may be forced to perform incompatible jobs:

- early-step feature formation
- mid-step mixing and routing
- late-step cleanup or prediction shaping

Making every layer unique solves that problem, but it spends bytes aggressively. The more compact alternative is to keep the heavy tensors shared and make specialization cheap.

## Cheap specialization mechanisms

Examples of low-byte specialization include:

- per-step learned scales or biases
- recurrence-step embeddings
- tiny adapters on only the most sensitive projections
- normalization gains that vary with depth step

These mechanisms are the main intuition behind [[hypotheses/phase-conditioned-sharing|phase-conditioned sharing]].

## Why it composes with compression work

Cheap specialization is especially attractive when paired with:

- [[notes/normalization-pre-projections|pre-projection normalization]] so repeated activations remain well behaved
- [[notes/outlier-aware-compression|outlier-aware compression]] so the tiny role-specific parameters do not become the new fragile bottleneck

## Related

- [[lanes/recursive-sharing|Recursive and shared-parameter architectures]]
- [[hypotheses/phase-conditioned-sharing|Phase-conditioned sharing]]
- [[hypotheses/recurrent-wide-architecture|Recurrent wide architecture]]
- [[notes/recursive-layer-sharing|Recursive layer sharing]]
