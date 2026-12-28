# RealTimeTurn: An Inspectable Real-Time System for Multiparty Turn-Taking via Causal Floor Awareness and Action Selection

[Paper](https://arxiv.org/abs/2612.23750) · [Code](https://github.com/Ruddy202/RealTimeTurn) · First posted 2026-12-15 · Checked 2026-12-28. Author-reported evidence. No rerun.

## Why It Matters

A pause that predicts a speaker change does not automatically invite an assistant into the conversation.

## Proactivity Signal

A causal floor estimator feeds a policy that can wait, acknowledge the current speaker or take the floor.

## Evaluation Setup

On 44 held-out meetings a change in metric reverses the policy ranking. A blinded bilingual comparison on 120 clips finds no reliable overall preference.

## Key Limitations

Replayed clips omit the conversational consequences of interrupting. The result also depends on what counts as an acceptable turn.

## Use For

Testing whether a change in offline turn scores is perceptible to listeners.
