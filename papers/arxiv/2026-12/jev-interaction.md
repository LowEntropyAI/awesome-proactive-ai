# Jev-Interaction: Configurable Turn-Taking in Full-Duplex Voice Dialogue

[Paper](https://arxiv.org/abs/2612.40556) · [Code](https://github.com/native-bond-lab/Jev-Interaction) · First posted 2026-12-24 · Checked 2026-12-28. Author-reported evidence. No rerun.

## Why It Matters

Choosing to yield and managing to stop playback are different events.

## Proactivity Signal

A policy can move the stopping point without changing the reply generator. The listener initiates the interruption.

## Evaluation Setup

The authors replay 48 English and Mandarin requests during two-sentence responses. Boundary stops become less reliable as the remaining playback window shrinks.

## Key Limitations

Fixed replies and replayed requests constrain the listener’s ability to adapt to the agent.

## Use For

Checking whether audio buffering defeats a turn-taking rule.
