# Designing and Evaluating Stagnation-aware Proactive LLM Agent in Group Brainstorming

[Paper](https://arxiv.org/abs/2612.09197) · First posted 2026-12-05 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

An ideation partner that answers only when mentioned cannot help a group that has stalled without noticing.

## Proactivity Signal

Every five seconds a detector reads the group chat and decides whether the discussion has stagnated enough to intervene, and whether to hold off because someone is typing. A generator then posts facts, summaries or invitations to quieter members.

## Evaluation Setup

Nine dyads (18 participants) in 30-minute text sessions against an @-mention reactive baseline. The proactive condition produced 209 ideas (30 developed in depth) against 169 (9 in depth), with higher mean novelty (0.59 vs 0.48, p < 0.05). Yet 13 of 18 participants preferred the reactive agent.

## Key Limitations

Small sample with a fixed condition order (proactive always second). Participants reported mistimed interventions, loss of control and pressure to respond. Text only; no code released.

## Use For

Evidence that unprompted group facilitation can raise output while users still prefer control.
