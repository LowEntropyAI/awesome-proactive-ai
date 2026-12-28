# Project Alicization Technical Report: Building ALICE, a Modular Full-Duplex AI Companion with Long-Term Memory and Expressive Speech

[Paper](https://arxiv.org/abs/2612.28911) · [Code](https://github.com/kkcc-1/Alicization) · [Model](https://huggingface.co/kkcc-x/Alice-Live) · First posted 2026-12-17 · Checked 2026-12-28. Author-reported evidence. No rerun.

## Why It Matters

A companion must sometimes initiate conversation while keeping an unfinished response from leaking into the next turn.

## Proactivity Signal

ALICE drafts speech speculatively, gates outward writes on the user yielding the floor and tests self-initiated speech separately from ordinary replies.

## Evaluation Setup

The authors report all 40 proactive cases passed in live trials versus 45% for a matched ablation, with zero intrusions in 20 matched silence cases. The report also covers memory and tool use.

## Key Limitations

The 40 cases are author-designed and the study separately reports 0 intrusions in 20 no-initiation controls. The complete system uses external backends for some tasks.

## Use For

Comparing spontaneous speech with handling interruptions in the same runtime.
