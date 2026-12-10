# LiveCue: Your VLM Is Secretly a Proactive Streaming Assistant

[Paper](https://arxiv.org/abs/2611.40933) · [Project](https://mcg-nju.github.io/LiveCue) · First posted 2026-11-30 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

Specialised streaming training may matter less than giving a general VLM the right task state and pacing.

## Proactivity Signal

The user states a task once; LiveCue routes it to a reusable protocol (steps, running count, one-time alert) and at each tick the frozen VLM chooses silence or response from the task state, pausing after each response.

## Evaluation Setup

Six benchmarks with 3,859 items and an LLM content judge. On a 27B model LiveCue scores 54.2 overall, best on every benchmark and 15.4 above prompting the same model directly; the 4B version scores 43.1 against 41.3 for an 11B streaming-trained model.

## Key Limitations

Hand-designed protocol library, a reimplemented baseline and LLM judging. Only 98% of decisions finished within one second on the 27B model. Code is announced.

## Use For

A training-free baseline for reporting on a task the user has already set.
