# Decoupling Seeking from Reasoning for Streaming Video Understanding

[Paper](https://arxiv.org/abs/2612.14518) · First posted 2026-12-09 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

Questions about the past and "tell me when" requests both need the right evidence found cheaply before the model reasons.

## Proactivity Signal

A frozen embedder scores incoming segments against the user's registered query and generated evidence targets; a rise flags a candidate moment and a frozen MLLM then answers or keeps waiting.

## Evaluation Setup

StreamArena, StreamingBench and OVO-Bench against eight streaming systems, all rerun, with an LLM judge on StreamArena. Proactive accuracy rises from 13.4 to 20.3 and distant-past accuracy from 15.1 to 18.8; timing accuracy 20.8 needs 116.5 MLLM calls per correct response against 1,199.6 for Response-G1, with 2.27 MiB of stored embeddings.

## Key Limitations

Evidence targets are generated once and never revised, a score rise cannot separate a precursor from the event, counting is weak and there is no audio. No code was found.

## Use For

Cheap evidence seeking for standing and retrospective streaming queries.
