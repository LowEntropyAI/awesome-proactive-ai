# StreamAPD: Self-Improving Offline Video LLMs for Online Interaction via Agentic Policy Distillation

[Paper](https://arxiv.org/abs/2612.11333) · [Project](https://alexios-hub.github.io/StreamAPD-Page/) · [Code](https://github.com/Alexios-hub/StreamAPD) · First posted 2026-12-07 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

Offline video models tend to answer at every step; they need to learn to stay silent until a query can be answered.

## Proactivity Signal

A training-free agent first routes each user query to immediate answering or monitoring, checks readiness and suppresses duplicates; StreamAPD then distils that behaviour into silence and response tokens in the base model.

## Evaluation Setup

About 10K self-generated training pairs, three backbones and nine benchmarks with an LLM judge. On Qwen3.5-9B the overall score rises from 35.70 to 48.84, StreamingBench proactive output rises by 28.40, and the distilled model is 2.25× faster than the agent.

## Key Limitations

Gains on some benchmarks are small, scores on SPOT and OmniMMI stay low, and there is no user study. Training data must be regenerated with the released agent.

## Use For

Converting an offline video model into one that waits until a user query can be answered.
