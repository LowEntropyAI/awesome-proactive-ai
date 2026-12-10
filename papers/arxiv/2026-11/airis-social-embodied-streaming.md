# AIRIS: Benchmarking Social Embodied Intelligence in Egocentric Streaming Videos

[Paper](https://arxiv.org/abs/2611.34347) · [Project](https://airis-bench.github.io) · [Code](https://github.com/AIRIS-bench/AIRIS) · First posted 2026-11-25 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

An embodied agent that reacts before someone's intent is clear can be as unhelpful as one that never reacts.

## Proactivity Signal

Over a causal egocentric prefix, probes ask the model to anticipate another person's intent, including answering "insufficient evidence" when it is not yet decidable, and then whether the ego agent should act, communicate, wait or refrain.

## Evaluation Setup

8,000 multiple-choice questions over 357 YouTube clips (10.91 h), 2,000 per stage, across 45 models with no human baseline. The best overall score is 0.726; the best intent-anticipation score is 0.237, no model exceeds 0.147 joint exact match on the full reaction chain, and premature commitment before intent is decidable runs 0.26–0.51.

## Key Limitations

Closed-set multiple choice probed at fixed times, so the model never initiates on its own. Offline video with VLM-assisted annotation; no robot in the loop. YouTube sources may disappear.

## Use For

Probing whether models wait for sufficient evidence before deciding to step in.
