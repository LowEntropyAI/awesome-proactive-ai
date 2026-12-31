# Asking or Confirming? How People and Simulated Users Answer AI Agents' Clarifying Questions

[Primary source](https://arxiv.org/abs/2612.49042) · [Code and answer-rate tables](https://github.com/ZihanChen1995/asking-or-confirming) · Checked 2026-12-31 · arXiv preprint (v1, 2026-12-30). Review depth: full-text results and the public repository; experiments not rerun.

## Why It Matters

Scope: **agent-initiated clarification within an ongoing request**, not an always-on assistant or a new proactive-agent architecture. A clarifying question should recover information the agent does not already have, but a menu written by the agent may instead encourage confirmation of its own proposal. Real users can disagree, type an alternative, or leave a question unanswered. Simulators that rarely do this can make an agent's interaction look more useful than it would be with people.

## Proactivity Signal

The observed action is an agent interrupting an ongoing task to request clarification through a multiple-choice menu. The study measures whether an answer differs from the agent's first proposal and separates two decisions: whether a person stays on the menu and which option they choose if they stay. It also examines how predicted answer probabilities can help rank clarification calls by their likelihood of receiving a redirecting answer. This is evidence relevant to ask-versus-act policies, not a deployed intervention policy or proof that skipping questions improves task success.

## Evaluation Setup

- The authors analyze 21,289 questions asked to 3,281 people in two public logs: [SWE-chat](https://huggingface.co/datasets/SALT-NLP/SWE-chat) (11,026 questions, 443 developers) and [Agent Arena](https://huggingface.co/datasets/lmarena-ai/agent-arena-10k) (10,263 questions, 2,838 general users).
- Developers took the first option in 59% of all questions, answered differently in 31%, and left 10% open. The corresponding shares for general users were 33%, 46%, and 21%.
- In matched questions from 1,200 sampled calls, 17% of developer and 34% of general-user responses were off-menu (typed or absent). Three Claude user simulators left the menu in at most 4% of cases; a fourth model was examined on a smaller subset. Most of the excess first-option selection came from staying within the menu, rather than choosing the first option more often conditional on remaining on it.
- A menu-first simulator uses empirical answer rates for the decision to leave the menu and the model for option selection. The study reports total variation distances of 4.6 and 4.2 percentage points from human outcome shares, compared with 15.6 and 30.9 for direct Opus answers. The corresponding fixed-rate-only distances are 4.7 and 3.5, so the model-based simulator is not uniformly superior to that baseline.
- For intervention selection, a retrospective ranking by predicted answer probabilities would retain 91% of developer and 85% of general-user calls with a redirecting answer if the lowest-ranked quarter of calls were skipped. It does not measure the actual effect of withholding those questions.

## Key Limitations

The data concern multiple-choice clarification menus in two particular platforms and populations, not all dialogue, permissions, or proactive assistant settings. Observed choice rates do not establish the causal effect of option order, recommended labels, or interruption timing. The redirecting-answer measure is not the same as downstream utility, task success, or user satisfaction, so the retrospective ranking should not be interpreted as a validated deployment policy.

The public repository supplies aggregate answer-rate tables, reference scoring and simulation code, prompts and codebooks; it does not redistribute the raw logs or include the extraction and sampling scripts, the comparison classifier, or interval computation. The model comparisons also cover a limited set of providers and model versions.

## Use For

Use as human-grounded evidence for simulator design, evaluating clarification quality and estimating the potential informational value of an interruption. Report first-option agreement and fixed empirical answer rates as model-free baselines. Preserve typed and unanswered outcomes rather than forcing a simulated user to click a menu option. When several clarification questions arrive together, consider sharing the simulated menu-participation decision at the call level. Validate any new ask-versus-act policy on human interactions before claiming downstream benefits.
