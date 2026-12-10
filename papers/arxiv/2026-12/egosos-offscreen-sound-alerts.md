# EgoSOS: Benchmarking Streaming Off-Screen Sound Understanding for Proactive Egocentric Assistants

[Paper](https://arxiv.org/abs/2612.01461) · [Project](https://cyongong.github.io/egosos/) · First posted 2026-12-01 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

A wearer busy with one task can miss the microwave beeping behind them; an assistant has to hear it and decide whether it is worth mentioning.

## Proactivity Signal

In the self-initiated track the model decides on its own whether an off-screen sound change warrants speaking up, under a fixed rule (off-screen and not caused by the wearer). A separate track handles standing "tell me when" requests.

## Evaluation Setup

2,249 human-verified questions from 380 Ego4D and EPIC-KITCHENS clips, 528 of them proactive over 1,649 query times; 14 omni-modal LLMs and a two-annotator human sample on 390 items. Gemini 3.1 Pro reaches 62.3 balanced accuracy and 34.9 precision on the self-initiated task, and the strongest model trails human listeners by about 18 and 31 points on the reactive and proactive tasks.

## Key Limitations

Whether the wearer missed a change is approximated by a rule, and proactivity is scored at fixed query times rather than by continuous polling. Gemini 3.1 Pro also proposed annotation moments. The benchmark is announced, not yet downloadable.

## Use For

Testing whether an egocentric assistant notices sounds outside the frame and speaks only when they matter.
