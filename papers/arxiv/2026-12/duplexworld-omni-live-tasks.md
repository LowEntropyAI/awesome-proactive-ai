# DuplexWorld-Omni: Live benchmarking of full-duplex audio-visual agents on everyday tasks

[Paper](https://arxiv.org/abs/2612.14354) · [Project](https://duplexworld.github.io/omni) · [Code](https://github.com/duplexworld/duplexworld-benchmark) · [Dataset](https://huggingface.co/datasets/CentificResearchLab/duplex-world-omni) · First posted 2026-12-09 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

A live assistant that talks and acts must also notice when something it sees deserves the user's attention, and ignore what does not.

## Proactivity Signal

Across five simulated worlds the agent converses and uses tools while visual cues appear. It must bring relevant cues (a doorbell, a speed-limit sign) to the user's attention unasked and ignore matched distractors; user plan changes are prompted separately.

## Evaluation Setup

360 three-stage tasks with 1,080 cues, nine systems, three runs each, a simulated user and code checks plus an LLM judge validated on 65 runs. The strongest system completes all three stages in 31.7% of tasks, handles 49.0% of user audio cues and only 32.6% of positive visual cues; on the proactivity skill a text-only system scores 71.8% against 50.4% for the best speech system.

## Key Limitations

Simulated worlds and users, English only, one user per call, and partly LLM-judged. The open baselines share a closed backend.

## Use For

Measuring unprompted cue reporting alongside tool use in live audio-visual agents.
