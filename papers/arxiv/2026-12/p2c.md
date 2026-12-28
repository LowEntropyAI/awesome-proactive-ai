# Prepare to Commit: Four-State On-Policy Self-Distillation for Proactive Video Response Timing

[Paper](https://arxiv.org/abs/2612.36752) · [Code](https://github.com/Zenithwaltzxystus/Prepare-to-Commit) · First posted 2026-12-22 · Checked 2026-12-28. Author-reported evidence. No rerun.

## Why It Matters

A video assistant needs a way to undo preparation before the user hears an unsupported answer.

## Proactivity Signal

For a standing request, the controller waits, prepares, cancels a pending preparation or responds. Distillation corrects targets against the student's own action history.

## Evaluation Setup

The training split contains 85,362 decisions across 1,689 streams, including 4,634 that call for an answer. The authors report gains over continued supervised fine-tuning on all eight timing metrics.

## Key Limitations

The controller gets a target from the user. Its cancellation rule applies only before a response goes out.

## Use For

Studying reversible preparation under a response deadline.
