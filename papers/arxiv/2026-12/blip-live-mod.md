# BLIP-Live-MoD: Learning to See Modalities on Demand for Proactive Streaming Video Understanding

[Paper](https://arxiv.org/abs/2612.23680) · First posted 2026-12-15 · Checked 2026-12-28. Author-reported evidence. No rerun.

## Why It Matters

An egocentric assistant can miss a cue if it only sees RGB, but continuous auxiliary sensing has a cost.

## Proactivity Signal

A controller picks the next modalities and whether to respond to a standing video task from the evidence already observed.

## Evaluation Setup

MM-ProBench has 1,002 human-verified events, 552 involving gaze and 450 involving depth. The authors report 37.0 mean F1 and estimate power savings separately on ProactiveVideoQA-EGO.

## Key Limitations

The energy estimate depends on sensing hardware. Trigger labels specify which events deserve attention.

## Use For

Comparing the value of extra sensing with the cost of an unnecessary response.
