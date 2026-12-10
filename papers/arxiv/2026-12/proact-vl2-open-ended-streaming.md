# Proact-VL2: Reinforcement Learning for Open-Ended Proactive Real-Time Streaming Interaction

[Paper](https://arxiv.org/abs/2612.01017) · First posted 2026-12-01 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

In co-watching and commentary there is no target event to flag, so a companion has to judge for itself whether and when a remark adds something.

## Proactivity Signal

With no per-event request, a 4B model decides whether, when and what to say during solo or joint commentary, task guidance and presentation, including staying silent and fitting in around a partner who is speaking. Reinforcement learning scores whole conversations rather than single turns.

## Evaluation Setup

OpenProact: SFT on 39,156 clips (461.3 h) and RL on 1,453 clips. The trajectory metric MM-TrajQ, judged by gpt-5.2, rises from 3.79 after SFT to 4.84 after RL; a human study of 20 clips and 180 ratings raises the human score from 3.87 to 6.18 and agrees with MM-TrajQ at ρ = 0.917. Grounding errors fall from 27.6% to 8.8%.

## Key Limitations

The same LLM-judged metric is both RL reward and evaluation, so reward hacking is possible. The human study is small, and the guidance task scores lower F1 than an MMDuet2 reward. No code, weights or data link was found.

## Use For

Open-ended speak-or-wait training for live companions without predefined trigger events.
