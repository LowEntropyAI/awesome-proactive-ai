# Clarification Timing under a Fixed Search Budget

[Paper](https://arxiv.org/abs/2612.41080) · First posted 2026-12-24 · Checked 2026-12-28. WSDM 2027 per the authors’ arXiv record. Author-reported evidence. No rerun.

## Why It Matters

A search result can reveal which interpretation has more documentation while telling the agent little about what the user meant.

## Proactivity Signal

Onset moves a single binary clarification along a fixed sequence of searches for an ambiguous question.

## Evaluation Setup

The study uses 792 held-out questions from a pool of 1,121 ambiguous questions. It fixes the search corpus and the oracle user. With four searches, asking first raises success from 0.283 to 0.446 relative to using search alone.

## Key Limitations

A controlled decision model supplies answers and priors. Real users and language models may change the question after exploration.

## Use For

Isolating the opportunity cost of delaying clarification.
