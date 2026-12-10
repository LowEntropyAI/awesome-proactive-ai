# Act like Humans: Building Proactive Response Ability of Video Multimodal Large Language Models via Training-free Information Estimation

[Paper](https://arxiv.org/abs/2612.05289) · [Code](https://github.com/Karm233/CIAct) · First posted 2026-12-03 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

People answer a question about a video once they have seen enough, not at a fixed time.

## Proactivity Signal

Frame relevance to the user's question accumulates in a decayed statistic; when it crosses a threshold the relevant frames are replayed to the MLLM and it answers.

## Evaluation Setup

OVO-Bench plus four long-video benchmarks under a respond-when-ready protocol, against eight streaming methods. OVO-Bench overall reaches 55.81 against 51.77 for the backbone, forward active responding 50.15 against 45.40, and on LVBench it saves about 27% of watching time; the decision costs 21 ms per frame.

## Key Limitations

Thresholds are set per evaluation, and counting drops from 37.70 to 25.93. The repository has no licence file or offline-benchmark scripts.

## Use For

A training-free trigger for answering once enough evidence has accumulated.
