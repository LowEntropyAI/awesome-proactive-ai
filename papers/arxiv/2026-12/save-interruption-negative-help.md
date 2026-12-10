# Interruption Is Negative Help: A Saved-Effort Currency for Proactive Personalized Assistance

[Paper](https://arxiv.org/abs/2612.12824) · [Code](https://github.com/ethanmock/SAVE-proactive-assistance) · First posted 2026-12-08 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

Acting early on a wrong prediction costs the user effort to notice and undo it, so help and interruption should be counted in the same unit.

## Proactivity Signal

On top of any next-step predictor, SAVE decides at each point whether to act or stay silent and how many predicted steps to pre-execute, scoring saved steps minus the cost of undoing wrong ones; silence scores zero.

## Evaluation Setup

Frozen replay on real logs: FingerTip (83 users, 3,416 decision points), CASAS smart homes (30 homes, 744,425 points) and AndroidControl (39,950 points), against eight gating baselines including PersonalAlign. The learned variant gains up to 13.6 saved steps per 100 decision points over the strongest external policy, and on FingerTip acts at 44% of points against 22% for a step-confidence gate.

## Key Limitations

Replay assumes a correct action leaves the user's later behaviour unchanged, and undo cost is a design assumption. Smart-home actuation is modelled, not observed. No live users; the learned variant roughly ties direct regression on the two GUI datasets. Weights are not released.

## Use For

A user-side objective for deciding how much to do before the user asks.
