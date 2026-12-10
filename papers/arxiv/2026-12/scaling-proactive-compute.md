# Scaling Proactive Compute: When Agents Anticipate the Task

[Paper](https://arxiv.org/abs/2612.00191) · [Project](https://proactive-compute.stanford.edu) · [Code](https://github.com/ScalingIntelligence/proactive-compute) · First posted 2026-11-30 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

Agents often sit idle with access to a repository or filesystem before any task arrives.

## Proactivity Signal

The agent studies its environment before a task arrives and plans during tool waits; tasks still come from the user, and it never chooses to offer help.

## Evaluation Setup

Four model families on nine benchmarks plus eight MLE-Bench tasks. A 128k-token study matches a 15× larger test-time budget on SWE-QA-Pro and 7× on StudyBench; a 16k study cuts tool calls from 46.9 to 4.5 per task, and online agents reach the median human 1.6–2.0× sooner.

## Key Limitations

Study budgets are set by hand, contexts are static so studies can go stale, and the study prompt is generic.

## Use For

Anticipatory preparation that makes later help cheaper and faster.
