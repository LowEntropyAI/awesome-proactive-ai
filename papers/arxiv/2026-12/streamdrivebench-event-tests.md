# StreamDriveBench: One Event, Three Tests, One Blind Spot

[Paper](https://arxiv.org/abs/2612.03793) · [Code](https://github.com/HelloWorld416/StreamDriveBench) · First posted 2026-12-02 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

A model that can describe a driving event afterwards may still fail to flag it while it unfolds.

## Proactivity Signal

Each driving event is tested three ways; in Event QA the model gets an explicit monitoring request and must answer when the condition first becomes observable, staying silent before or throughout if it never happens.

## Evaluation Setup

1,935 human-verified questions from 648 driving videos grouped into 815 events, 14 models and a human expert reference, scored without an LLM judge. GPT-5.6 Sol is correct and timely on 60.49% of Event QA against 92.13% for the human; Qwen3-VL-8B scores 1.22 while staying silent 98.20% of the time. Joint success on all three tests for the same event is 33.38% against 87.61%.

## Key Limitations

Recorded video and multiple choice in fixed 15-second windows, so long-term memory is not tested. Data is announced.

## Use For

Checking that event understanding carries over to timely flagging under a monitoring request.
