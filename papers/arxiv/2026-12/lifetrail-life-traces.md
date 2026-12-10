# LifeTrail: Benchmarking Multimodal Memory, Personalization, and Proactive Assistance over Long-Horizon Real-World Life Traces

[Paper](https://arxiv.org/abs/2612.09085) · [Project](https://wangzixuan-looki.github.io/lifetrail.github.io) · First posted 2026-12-05 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

Personal assistants must connect months of photos, audio and places with what a person needs right now.

## Proactivity Signal

A multiple-choice benchmark over lifelogs; its proactive group asks whether to interrupt or wait, which message to send, and what the person will do next. The model answers posed questions.

## Evaluation Setup

LifeAtlas holds over 180k records from 154 users over up to 91 days; 1,327 questions kept only where users endorsed the answer. Every memory and retrieval setting stays at least 15 points below gold evidence; should-disturb accuracy rises from 35.3% to 86.6% with high reasoning effort, and the best model reaches 74% on the hard subset.

## Key Limitations

One camera device, a narrow population, frozen histories, LLM-written questions and multiple-choice format. Release rights are reserved by the company.

## Use For

Real-world lifelog evaluation of memory with an interrupt-or-wait sub-task.
