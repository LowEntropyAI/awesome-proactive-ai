# ProSeek-Bench: Do Mobile Agents Know What to Seek and When to Proact?

[Paper](https://arxiv.org/abs/2612.26541) · [Code](https://github.com/DarlingYin/ProSeek-Bench) · First posted 2026-12-16 · Checked 2026-12-28. Author-reported evidence. No rerun.

## Why It Matters

A plausible suggestion can arrive before the agent has checked the fact that justifies it.

## Proactivity Signal

Agents watch GUI changes, optionally seek facts outside the current screen and decide when to commit to a need.

## Evaluation Setup

373 replayable episodes, including 37 no-need controls, cover GUI-Only, Active and Long-Term settings. Removing persistent state substantially reduces evidence F1 in the long-term setting.

## Key Limitations

The available queries and acceptable windows are specified by the benchmark. People may tolerate different delays.

## Use For

Separating missed opportunities from guesses made without evidence.
