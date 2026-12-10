# ProactiveAudioBench: Evaluating Condition-Driven Responses in Audio Streams

[Paper](https://arxiv.org/abs/2611.41621) · First posted 2026-11-30 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

Listening assistants are asked to watch for sounds, speech or music events, and must neither miss them nor cry wolf.

## Proactivity Signal

Given a listening request (first, every or nth occurrence, or a match against reference audio), the model must notify when the condition is met and stay silent on negatives.

## Evaluation Setup

1,999 requests over 26.1 hours of audio (1,024 positive, 975 negative) across 22 subtasks and 23 model–interface configurations, with an LLM content judge (93% agreement with humans). The best simulated-streaming F1 is 44.4; high-recall open models have joint precision of only 1.9–7.7%, and every native streaming configuration stays below 12% joint recall.

## Key Limitations

No limitations section or human baseline; some audio is synthetic or spliced, and native results depend on reply segmentation. No release was found.

## Use For

Condition-triggered notification across sound, speech and music streams.
