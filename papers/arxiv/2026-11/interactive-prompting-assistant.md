# Interactive Prompting Assistant: Just-in-Time Requirement Clarification for Agentic Software Development

[Paper](https://arxiv.org/abs/2611.35585) · [Code](https://anonymous.4open.science/r/Interactive-Prompting-Assistant) · First posted 2026-11-26 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

Ambiguities in a coding-agent prompt are cheapest to fix while the developer is still writing it.

## Proactivity Signal

While the developer types, a token-level controller chooses wait, track or verify; on verify, a reasoning model may raise a clarification question about the unfinished requirement.

## Evaluation Setup

100 HiL-Bench software tasks with 353 blockers, LLM-simulated authors and an LLM judge. Blocker response improves by 4.5–13.0 points over post-hoc clarification; controller verify F1 is 0.184 against 0.119 for fixed chunking.

## Key Limitations

No human users, software engineering only, and low absolute verify F1; hard blockers take about 200 seconds. The trained controller is not released.

## Use For

Timing clarification questions inside a prompt as it is written.
