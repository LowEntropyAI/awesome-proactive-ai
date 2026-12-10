# ρ-bench: Evaluating Goal-Directed Initiative in Role-Based Agents

[Paper](https://arxiv.org/abs/2612.03181) · [Code](https://github.com/3ChatAI-NCT/rho-bench) · [Dataset](https://huggingface.co/datasets/3chat/rho-bench) · First posted 2026-12-02 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

A capable agent in a role also has to decide what is worth pursuing, and when to stop because permission is missing.

## Proactivity Signal

An advisor agent in a customer-opened conversation must find context, form its own objective, check authorization, then proceed, adapt, hand off or stop. Five conditions vary information, how explicit the objective is, and opportunity or permission.

## Evaluation Setup

150 task families (750 tasks) across three business domains, seven models, three trials each, with a simulated customer that is also the main judge. Claude Opus 5.5 leads natural role fulfilment at 45.1%; the frontier lead shrinks from 11.0 points under explicit requests to 4.4 under natural openings, and all three attempts succeed on only 10.7% of model–family pairs.

## Key Limitations

Simulator and judge share a model, expert validation is qualitative, and controlled contrasts cover two of three domains.

## Use For

Separating objective formation and permission checks from task execution.
