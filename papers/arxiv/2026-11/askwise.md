# AskWise: Execution-Guided Clarification of Intent and Data in Text-to-SQL

[Paper](https://arxiv.org/abs/2611.27474) · [Code](https://github.com/fmh1art/AskWise) · First posted 2026-11-20 · Checked 2026-12-28. Author-reported evidence. No rerun.

## Why It Matters

Two interpretations can agree on today’s records and diverge after a correction.

## Proactivity Signal

The agent runs candidate queries on possible repairs and asks only about a choice whose effect can be isolated in the results.

## Evaluation Setup

The paper examines 120 sales tasks and contrasts query outputs across changed records on AmbiQT, including 1,206 eligible cases.

## Key Limitations

The answers depend on which candidate queries and data repairs are considered. Executions have a cost of their own.

## Use For

Distinguishing ambiguity about user intent from ambiguity in stored data.
