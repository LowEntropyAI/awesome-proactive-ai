# Edit Recommendation: Can LLMs Anticipate Edit Requests from Users, and When?

[Paper](https://arxiv.org/abs/2611.21155) · [Code](https://github.com/ntt-dkiku/llm-edit-recommendation) · First posted 2026-11-16 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

After an assistant produces a draft, users often ask for the same kinds of edits; offering them early helps only when the guess is good.

## Proactivity Signal

After producing an artifact, the assistant predicts the user's next edit requests before they are sent, and a trained gate decides whether to show the suggestions or stay silent.

## Evaluation Setup

EditRecBench from WildChat logs: 12,298 samples (1,136 test). Across eight LLMs, pass@5 ranges from 10% to 47%. The gate reaches AUROC 0.690 against 0.587 for the best baseline on seen predictors, and showing only the top 20% raises pass@5 by 12–25 points while cutting suggestion frequency by 72%. An LLM judge scores matches.

## Key Limitations

No user study, and the gate still pays the predictor's cost. Requests that add new information cannot be predicted. The repository is empty and the blog page returned 404.

## Use For

Gating anticipatory edit suggestions so they appear only when likely to match.
