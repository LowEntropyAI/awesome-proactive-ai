# SPAR: Selective and Proactive RAG for Low-Latency Streaming SpeechLLMs

[Paper](https://arxiv.org/abs/2612.35317) · First posted 2026-12-21 · Checked 2026-12-28. Author-reported evidence. No rerun.

## Why It Matters

An assistant can anticipate a search internally while leaving the user’s speaking turn intact.

## Proactivity Signal

A partial spoken question triggers retrieval. A draft confidence decision controls whether to wait for evidence before answering.

## Evaluation Setup

On two spoken QA datasets SPAR answers 19–34% of questions without waiting, with similar accuracy to the paper’s always-retrieve baselines.

## Key Limitations

The user initiates every question. Savings depend on the latency of the retrieval service.

## Use For

Estimating the value of starting background work before a spoken request ends.
