# PIPA: Profile-Inferred Personalization Adaptation for Proactive Agent

[Paper](https://arxiv.org/abs/2612.08826) · [Code](https://github.com/ntliam/pipa-release) · First posted 2026-12-05 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

The same suggestion can be welcome to one person and an intrusion to another, and an agent rarely has much history to tell which.

## Proactivity Signal

At each step the agent chooses silence, a question, a suggestion or an action. It keeps a per-user belief over how receptive that person is in recurring contexts, simulates their response, and penalises uncertain intrusions.

## Evaluation Setup

ProAgentBench (904 decisions, 17 users) plus π-Bench and KnowU-Bench with three backbones and five memory baselines. Proactive-timing AUROC reaches 0.891, 0.854 and 0.910 across backbones; shuffling profiles between users drops it from 0.891 to 0.492. Free-form suggestions are judged by an LLM.

## Key Limitations

Behavioural feedback is only a proxy for preference, benchmarks have 4–17 users, and suggestion-quality gains are within noise. No live longitudinal study. The code repository is not linked from the paper.

## Use For

Per-user receptivity modelling for choosing between silence, asking, suggesting and acting.
