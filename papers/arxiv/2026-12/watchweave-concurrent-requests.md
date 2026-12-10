# WatchWeave: Concurrent Proactive Perception and Transactional Action over Streaming Video

[Paper](https://arxiv.org/abs/2612.03640) · First posted 2026-12-02 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

Users change and cancel what they asked an assistant to watch for, and a stale request should not still fire.

## Proactivity Signal

A training-free runtime keeps each standing request as a versioned record with its own reminder history, decides when each warrants a notification, and checks it was not edited or cancelled before releasing the answer.

## Evaluation Setup

IPIBench (3,738 episodes) and OmniInteract (250 samples, LLM-judged), against published baseline numbers. IPIBench overall reaches 30.58% and 34.54% with 8B and 32B backbones (human 95.78); OmniInteract IA-QTF1 is 0.420 against 0.368 for the best published system.

## Key Limitations

Far below human level, latency measured on only nine episodes, and no limitations section. No code was found.

## Use For

Managing several editable watch requests over one stream.
