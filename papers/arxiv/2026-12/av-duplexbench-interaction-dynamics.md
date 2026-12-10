# AV-DuplexBench: Benchmarking Interaction Dynamics in Full-Duplex Audio-Visual Dialogue

[Paper](https://arxiv.org/abs/2612.11004) · First posted 2026-12-07 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

An audio-visual assistant must know both when to change what it is doing and when to keep going.

## Proactivity Signal

Nine tasks over 845 clips cross assistant state, cue modality and change versus preservation. Its visual proactive-response subset requires a spoken instruction first, so it tests standing requests rather than unprompted initiative.

## Evaluation Setup

About 21 hours of clips with synthetic user speech and GPT-5 segmentation and scoring (97% agreement on 200 samples), across 13 systems. The best interaction score is 51.8; systems react to audio cues 66.3% of the time but only 14.2% to visual cues while speaking, and nine systems reach 0–15% proactive response while over-responding 51–95% of the time.

## Key Limitations

Synthetic user speech, open-loop replay and fixed five-second windows. The code and data link returned 404.

## Use For

Separating when duplex systems should change behaviour from when they should keep it.
