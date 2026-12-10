# CoPlay: Learning When to Speak and What to Say as Game Companions

[Paper](https://arxiv.org/abs/2611.37162) · [Project](https://openraiser.github.io/CoPlayer/) · [Code](https://github.com/openraiser/CoPlayer) · [Dataset](https://huggingface.co/datasets/OpenRaiser/CoPlayBench) · First posted 2026-11-27 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

A warning about an incoming threat helps only while the player can still act, and for most of a session the right move is silence.

## Proactivity Signal

After one opening persona instruction, the companion watches gameplay and decides every few seconds whether to speak, what to say and what to note, with no question asked. A separate track answers player questions.

## Evaluation Setup

CoPlayBench covers 818 test videos from nine games (97.7 h, 5,153 events), with events proposed by three models and approved by three annotators. The trained CoPlayer gives correct, fitting advice 34.3% of the time against 14.5% for the best of eight frontier models, and lands lines in required speaking windows 43.7 points more often than a random speaker with the same line count (28.0 for the best frontier model). It still misses 31.1% of windows.

## Key Limitations

Interruptions roughly double after RL, and final checkpoints were tuned with knowledge of earlier benchmark results. The LLM judge agrees only moderately with humans on the joint proactive criterion (ρ = 0.725). No audio or long-term memory; no live players. Weights were not found.

## Use For

A timing-aware benchmark and training recipe for companions that mostly stay quiet.
