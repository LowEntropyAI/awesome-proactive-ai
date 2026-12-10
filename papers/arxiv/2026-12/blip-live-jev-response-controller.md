# BLIP-Live-Jev: Learning Jev-Style Response Decision Controller for Proactive Streaming Video Assistance

[Paper](https://arxiv.org/abs/2612.07612) · [Project](https://bliplive.salesforceresearch.ai/blip-live-jev/) · [Code](https://github.com/SalesforceAIResearch/BLIPLiveJev) · [Model](https://huggingface.co/Salesforce/BLIP-Live-Jev) · First posted 2026-12-04 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

Calling a large answer model every second is expensive when useful responses are rare.

## Proactivity Signal

A separate 2B controller picks silence, standby or response at each step and calls a frozen answer model only on response. It is trained with SFT and then episode-level RL on standing "let me know when" requests.

## Evaluation Setup

Fourteen tasks across ProactiveVideoQA, ESTP-Bench and StreamingBench, with an LLM judge. ESTP mean PAUC-F reaches 28.99 against 28.81 for BLIP-Live. It runs 9.0× faster on ProactiveVideoQA and cuts Gemini answer-model tokens by 96.6%. It trails BLIP-Live on ProactiveVideoQA (45.05 vs 49.08).

## Key Limitations

Swapping the answer model lowers some subsets, and results depend on an LLM judge. Training code and data are not released.

## Use For

Cheap response gating in front of any answer model for standing requests.
