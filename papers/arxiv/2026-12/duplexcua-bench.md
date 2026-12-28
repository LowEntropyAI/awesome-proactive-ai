# DuplexCUA-Bench: Benchmarking Full-Duplex Voice Agents for Computer Use

[Paper](https://arxiv.org/abs/2612.32416) · [Code](https://github.com/cybopal/full-duplex-cua-bench) · [Dataset](https://huggingface.co/datasets/cybopal/full-duplex-cua-bench) · First posted 2026-12-19 · Checked 2026-12-28. Author-reported evidence. No rerun.

## Why It Matters

A voice assistant that stops speaking can still click the wrong button.

## Proactivity Signal

Timed background speech, corrections and stop commands test selective response and action cancellation during a delegated task.

## Evaluation Setup

The suite covers 421 Web items per language and 274 English macOS items. The Web tasks use English and Chinese. Application checks verify what changed after the audio played.

## Key Limitations

Recorded speech fixes the interruption time. A human watching the cursor could change what they say.

## Use For

Checking whether an action has really stopped after a spoken interruption.
