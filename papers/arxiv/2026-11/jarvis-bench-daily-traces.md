# JARVIS-Bench: Benchmarking Personal Intelligence Agents on Long-Horizon Real-User Daily Traces

[Paper](https://arxiv.org/abs/2611.40844) · [Code](https://github.com/AgentMemoryWorld/JARVIS-Bench) · [Dataset](https://huggingface.co/datasets/WZDavid/JARVIS-Bench) · First posted 2026-11-30 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

Personal agents are expected to learn routines and unspoken preferences from weeks of real life, not synthetic profiles.

## Proactivity Signal

Mostly a personalisation and memory benchmark. One task asks, per logged event, whether the user would have benefited from proactive help at that moment, labelled by the participants themselves; no help is delivered.

## Evaluation Setup

42 real users over 28–44 days (18,471 events, about half synthetic expansions) and 54 LLMs on preference reasoning; the proactive task uses 254 anchors from 15 users and ten models. The best preference accuracy is 73.2% with oracle memory; on proactive help the best text-only F1 is 70.5%, but its per-user mean is 45.1%.

## Key Limitations

42 mostly US users, synthetic events from one generator and a small proactive pool. Code and data are not linked from the paper.

## Use For

Real-user traces for testing whether an agent knows when help would have been welcome.
