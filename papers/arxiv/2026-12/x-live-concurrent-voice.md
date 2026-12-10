# X-Live: Concurrent Speaking and Acting in Real-Time Voice Agents

[Paper](https://arxiv.org/abs/2612.14829) · [Code](https://github.com/HengtaoWu/xlive) · [Model](https://huggingface.co/HengtaoWu/X-Live-Dual) · [Dataset](https://huggingface.co/datasets/HengtaoWu/X-Live-SFT) · First posted 2026-12-09 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

When one stream both talks and issues tool calls, each interferes with the other.

## Proactivity Signal

A dual-branch front end separates speech from an action gate that chooses to delegate, update, inspect or cancel background tasks, always in response to user requests.

## Evaluation Setup

FDB-v3 and a new AsyncVoiceBench (100 episodes, 456 real utterances, LLM judge) plus a six-listener study. AsyncVoiceBench pass@1 is 0.470 against 0.230; FDB-v3 tool selection, argument accuracy and pass@1 reach 0.887, 0.680 and 0.600.

## Key Limitations

Cascaded pipeline, few backbones, an English-only benchmark and a 93.5% filler rate.

## Use For

Keeping speech and background tool actions from interfering in voice agents.
