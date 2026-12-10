# Know Your Role, Take Your Turn: Socially Grounded Multi-Party Dialogue Agents

[Paper](https://arxiv.org/abs/2611.37659) · First posted 2026-11-27 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

In group conversation an agent must know who is being addressed and whether it is its place to speak.

## Proactivity Signal

A diagnostic probe on scripted TV dialogue: recognise the addressee, judge whether a given participant could plausibly speak next, then respond. No user-facing assistance.

## Evaluation Setup

MPDD (1,033 Chinese dialogues) and a reconstructed Bazinga! subset, four LLMs with and without social-relation information. Relation information raises GPT addressee exact match from 0.7319 to 0.7949; one open model says yes to nearly every candidate speaker.

## Key Limitations

Scripted, text-only TV dialogue with manually inferred relations; turn-taking is probed by prompting only. The code repository returned 404.

## Use For

Diagnosing social-role grounding before multi-party turn-taking.
