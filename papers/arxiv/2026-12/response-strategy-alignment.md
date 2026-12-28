# Knowing How to Respond: Response-Strategy Alignment and LLM-as-a-Judge Reliability

[Paper](https://arxiv.org/abs/2612.26537) · First posted 2026-12-16 · Checked 2026-12-28. Author-reported evidence. No rerun.

## Why It Matters

An automatic judge may reward an immediate answer even if the user supplied too little information.

## Proactivity Signal

The assistant can ask, collect information, answer conditionally, answer directly or decline. The audit checks how these choices vary with ambiguity.

## Evaluation Setup

Multiple judges label 536 Chatbot Arena conversations, with human judgments on 112. Humans see an advantage for indirect replies on underspecified requests.

## Key Limitations

These are observational associations. A person who receives a follow-up may have written a systematically different request.

## Use For

Validating the judge used to reward clarification behavior.
