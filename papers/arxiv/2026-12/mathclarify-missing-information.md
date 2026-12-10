# MathClarify: Proactive Clarification for Real-World Multimodal Mathematical Reasoning

[Paper](https://arxiv.org/abs/2612.10588) · First posted 2026-12-07 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

Photographed exam problems often miss a critical number or figure, and guessing gives confident wrong answers.

## Proactivity Signal

Given a problem image, the model decides whether to ask one clarification question before solving.

## Evaluation Setup

2,421 Chinese high-school problems, 294 of which need clarification, across 31 MLLMs and four conditions, with an LLM simulated answerer. On those 294 cases Doubao-Seed-2.0-Pro scores 52.7 direct, 53.4 when allowed to ask, 60.2 when forced to ask and 68.0 with complete information, asking a valid question only 5.8% of the time.

## Key Limitations

One clarification turn, a single Chinese source, an LLM gate and answerer, and only 294 clarification cases. No release found.

## Use For

Showing that models rarely ask even when asking would help.
