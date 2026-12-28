# MERA: Learning to Remember and Respond in Streaming Video

[Paper](https://arxiv.org/abs/2612.19566) · First posted 2026-12-12 · Checked 2026-12-28. Author-reported evidence. No rerun.

## Why It Matters

A model may have enough evidence to answer and still owe the user silence because it already answered.

## Proactivity Signal

A learned gate checks answer history alongside compressed visual memory before emitting another answer to an existing request.

## Evaluation Setup

On ProactiveVideoQA and the forward responding subset of OVO-Bench, the authors evaluate timing and content. Adapting the gate cuts response count by 70.2% relative to the unadapted gate.

## Key Limitations

Fewer replies can also conceal missed events. The comparison depends on the base gate and task annotations.

## Use For

Diagnosing duplicate notifications separately from memory loss.
