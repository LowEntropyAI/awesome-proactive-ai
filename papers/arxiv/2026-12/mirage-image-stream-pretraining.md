# MIRAGE: Unlocking Proactive Video Understanding from Image Streams

[Paper](https://arxiv.org/abs/2612.11602) · [Project](https://kyutai.org/mirage) · [Code](https://github.com/kyutai-labs/mirage) · [Model](https://huggingface.co/kyutai) · [Dataset](https://huggingface.co/datasets/kyutai/MIRAVID) · First posted 2026-12-07 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

Learning when to speak needs dense timing labels that real video rarely has.

## Proactivity Signal

At every frame the model emits a speak or silence token. Synthetic image streams built from image–text data, plus 176k auto-annotated videos, teach it when a reply to an earlier request becomes due; cross-attention keeps image tokens out of the cache.

## Evaluation Setup

Seven backbones from 0.8B to 9B on four proactive benchmarks under a stricter single-checkpoint protocol. The 9B model averages 51.9 against 37.2 for the best baseline and scores 56.0 against 44.4 on StreamingBench proactive output; memory grows about 21 MiB per minute, roughly 30× less than MOSS-VL. It does not win ProactiveVideoQA (43.2 vs 45.6).

## Key Limitations

All proactive tasks answer an earlier request. Baselines were re-run under a protocol that differs from their published settings, and some content scores rely on an LLM judge. No user study.

## Use For

Open synthetic pretraining data and models for frame-level speak-or-wait timing.
