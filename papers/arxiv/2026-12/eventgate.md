# EventGate: Hand-Object Interaction-Weighted Event Gating for Proactive Robotic Assistance

[Paper](https://arxiv.org/abs/2612.26362) · First posted 2026-12-16 · Checked 2026-12-28. Author-reported evidence. No rerun.

## Why It Matters

Continuous motion in a workshop can trigger expensive checks even while a person is making steady progress.

## Proactivity Signal

The gate combines predicted object motion and hand interactions to select windows for a downstream assistance decision.

## Evaluation Setup

The authors test assembly and battery replacement with an SO101 robot, including 25 act and 25 wait episodes per setting and both action and wait targets.

## Key Limitations

A missed window can hide a real need from the semantic model. The tasks cover a small set of workspaces.

## Use For

Measuring the cost and coverage of an assistance trigger before running a larger model.
