# PhysiOmniDuplex-Bench: A Benchmark for Embodied Interactive Agents in Real-World Physical Environments

[Paper](https://arxiv.org/abs/2611.40424) · [Dataset](https://huggingface.co/datasets/AgiBot-PhysiOmniDuplex-Bench/PhysiOmniDuplex-Bench) · First posted 2026-11-30 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

A service robot in a shop or lobby has to decide when to greet, warn or back off, not only answer questions put to it.

## Proactivity Signal

The Proactive Service category (298 sessions) asks whether the system starts speaking on its own: social initiation, risk warnings, non-intervention controls and graceful withdrawal after refusal. In the main mode no cue is added.

## Evaluation Setup

1,507 sessions in four categories, 130 of them real robot recordings, replayed causally to five real-time services and scored by an LLM judge. The best risk-warning speaking rate is 49% and the best social-initiation rate 34%; on non-intervention controls GPT Realtime intervenes wrongly 66% of the time. Some results are marked as pending verification.

## Key Limitations

Most proactive cases are model-generated, replay is open-loop, and closed-loop and on-robot protocols are only specified. No evaluation code was found, and the dataset is not linked from the paper.

## Use For

Separating warranted from unwanted initiative for embodied service agents.
