# Watch Continuously, Answer Selectively: Gating VLMs for Proactive Streaming Video Understanding

[Paper](https://arxiv.org/abs/2612.25971) · [Project](https://pwang322.github.io/StreamingWAS/) · [Repository (README only)](https://github.com/pwang322/StreamingWAS) · First posted 2026-12-16 · Checked 2026-12-28. Author-reported evidence. No rerun.

## Why It Matters

Repeatedly decoding a response consumes resources and can annoy someone watching for a single event.

## Proactivity Signal

Hierarchical memory retains observations and a lightweight gate decides when the model has seen enough to answer the query.

## Evaluation Setup

The study varies frozen backbones and evaluates answer correctness and timing together with Proactive Answering Score, tracking processed visual input and decoder calls.

## Key Limitations

The supplied query determines what matters. The score depends on how a benchmark defines a timely answer.

## Use For

Comparing response gates while keeping the underlying model fixed.
