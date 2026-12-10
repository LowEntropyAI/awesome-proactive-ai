# AmphionLive: An Open-Source Full-Duplex Voice Interaction Agent

[Paper](https://arxiv.org/abs/2612.13684) · [Code](https://github.com/AmphionTeam/AmphionLive) · [Model](https://huggingface.co/AmphionLive) · [Dataset](https://huggingface.co/datasets/AmphionLive/EmiliaDuplex) · First posted 2026-12-08 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

Open full-duplex agents with tool use have lagged closed realtime APIs.

## Proactivity Signal

A fast spoken front end decides turn-taking and barge-in every 80 ms and passes requests to an asynchronous backend agent; it does not initiate help on its own.

## Evaluation Setup

Full-Duplex-Bench v1/v1.5, FDB v3, τ-Voice and others against about twelve systems: 1.00 s turn latency, 97.5% timely takeover, 4.2% cut-ins, 52% strict pass@1 on FDB v3, and 51.6% on τ-Voice 2.0 against 67.8% for GPT-Live-1.

## Key Limitations

Takes over only 39.8% of real human pauses, responds to 88.0% of side talk, trails closed APIs on tool use and drops in Chinese.

## Use For

An open data, model and harness stack for full-duplex voice agents.
