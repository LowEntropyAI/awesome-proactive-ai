# LiveCPR: A Benchmark and a Runtime Verifier for Time-Critical Proactive Mistake Correction

[Paper](https://arxiv.org/abs/2612.10144) · [Code](https://github.com/Kratos-Wen/LiveCPR) · [Dataset](https://huggingface.co/datasets/KratosWen/LiveCPR) · First posted 2026-12-07 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

A CPR correction helps only while the mistake is still visible and fixable, so an unwarranted or late reminder is a failure, not a near miss.

## Proactivity Signal

Every two seconds the system either stays silent or names one correction, with no request from the rescuer. A reminder counts only while the mistake is open and correctable. Monitor compiles a 30-item clinical rubric into temporal-logic checks over a frozen MLLM's answers and measured motion.

## Evaluation Setup

380 recordings (18.1 h) from 84 hospital sessions with 37 rescuers, Ego-Exo4D and 221 public segments, with 2,823 mistake events labelled from expert corrections. Twelve MLLMs reach at most 4.9% precision; at the median, Monitor is three times as precise (12.1% vs 4.1%) and raises critical recall from 13.9% to 29.9%. Ten streaming video LLMs, an oracle, a phase prior and random reminders are also compared.

## Key Limitations

Adult basic life support only, replayed offline with no live rescuer study. Seven in ten critical mistakes are still missed, and judging how a step is performed is near chance.

## Use For

Scoring whether an unprompted correction was warranted at the moment it was given.
