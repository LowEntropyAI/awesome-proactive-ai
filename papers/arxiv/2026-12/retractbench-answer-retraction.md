# RetractBench: Measuring, Explaining, and Repairing Answer Retraction Failures in Streaming Video MLLMs

[Paper](https://arxiv.org/abs/2612.12398) · [Code](https://github.com/wsqmyself/RetractBench) · First posted 2026-12-08 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

A streaming answer that was right when given can become wrong later, and the user may still be relying on it.

## Proactivity Signal

Tests whether a model revises its own standing yes/no answer after later frames invalidate it. The model is polled at fixed times, so it never chooses when to speak.

## Evaluation Setup

8,005 items from 6,141 videos (758 test) with a human audit at κ 0.86, across 12 backbones and nine streaming systems. Retraction F1 ranges from 0.176 to 0.578; the training-free CLAIM method improves backbones by 0.122–0.304.

## Key Limitations

Binary questions only, items built by an LLM pipeline, and no user study. CLAIM and evaluation code are not in the repository.

## Use For

Checking that streaming models withdraw answers the video has since contradicted.
