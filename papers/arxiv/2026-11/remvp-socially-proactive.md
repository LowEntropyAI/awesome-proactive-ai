# How to Learn from Videos through Recursive Self-Improvement for Socially Proactive Intelligence?

[Paper](https://arxiv.org/abs/2611.38691) · First posted 2026-11-28 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

Judging whether a robot should step in depends on relationships and norms that are hard to retrieve from past examples.

## Proactivity Signal

Given a video and candidate robot actions, a frozen VLM labels each Should or Should Not; ReMVP evolves a prompt that writes a video-specific skill to guide that judgment. Nothing is executed.

## Evaluation Setup

RobotEQ-Video (2,146 videos, 17,544 candidate actions; 213 test videos) across eight open 4–8B VLMs. Qwen3-VL-8B rises from 69.80 to 74.83 average and LLaVA-OV-2-8B from 53.84 to 62.82; ReMVP beats a fixed policy on all eight backbones.

## Key Limitations

Offline labels on recorded video with no robot. The authors note retrospectively selected test peaks may overestimate generalisation, and two tables disagree on the test split. No code found.

## Use For

Improving offline should-intervene judgments for social robots.
