# StreamJIT: Duplex inference for Timely Proactive Video Interaction

[Paper](https://arxiv.org/abs/2612.15490) · [Project](https://yxy0807.github.io/StreamJIT/) · [Code](https://github.com/YXY0807/StreamJIT) · First posted 2026-12-09 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

Event coverage alone cannot tell whether alerts came late, too often or for events that never happened.

## Proactivity Signal

For one standing monitoring request, a notification head decides at each step whether to alert, trained with a sequence-level objective that penalises missed, late and extra alerts; answers are prepared in parallel with perception.

## Evaluation Setup

JIT-Respond (507 videos, 774 requests; test set of 77 human-verified requests) plus five external benchmarks. Request fulfilment rate, which requires every event to be alerted on time with no extras, reaches 38.96% against 15.58% for the backbone and 27.27% for always staying silent. In real time, mean answer delivery latency is 0.509 s.

## Key Limitations

Only 17.65% on recurring events, 66.67% correct silence on no-event requests, a small test set, and training on the benchmark's own split. Code, weights and data are announced.

## Use For

A strict per-request metric and training objective for alert timing and count.
