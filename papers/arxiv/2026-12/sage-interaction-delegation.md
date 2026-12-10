# Sage-Interaction, an Omni Interaction Model with Agentic Task Delegation

[Paper](https://arxiv.org/abs/2612.02084) · [Code](https://github.com/InternLM/Sage-Interaction) · [Model](https://huggingface.co/internlm/Sage-Interaction) · First posted 2026-12-01 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

A real-time assistant must keep talking while long tasks run in the background, and report back at the right moment.

## Proactivity Signal

Every second the model chooses to listen, speak or delegate a request to a background agent. Its proactive behaviour covers reminders and event-triggered video responses tied to standing instructions.

## Evaluation Setup

FD-Bench v1/v1.5 against about twelve systems, plus delegation and timer benchmarks without stated sizes. Delegation F1 reaches 80.47 against 67.61, FD-Bench v1.5 aggregate 80.73, and ProactiveVideoQA PAUC 42.3.

## Key Limitations

Latency stays above one second, training dialogues are synthetic, and the delegation benchmarks are not fully described. No training data was found.

## Use For

An open omni model combining full-duplex talk with background delegation.
