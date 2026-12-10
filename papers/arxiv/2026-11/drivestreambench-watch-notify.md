# DriveStreamBench: Evaluating User-Conditioned Watch-and-Notify in Streaming Driving Video

[Paper](https://arxiv.org/abs/2611.40972) · [Code](https://github.com/AMAP-ML/DriveStreamBench) · First posted 2026-11-30 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

An in-car assistant asked to "alert me when the lead car moves" must fire once, on time, and stay quiet otherwise.

## Proactivity Signal

Given a user watch instruction, the model outputs ALERT or no reply each second over a causal front-camera stream.

## Evaluation Setup

5,003 training and 1,949 test sessions plus 399 out-of-distribution sessions. A Qwen3-VL ladder scores 5.1% to 41.7% core macro AlertScore; the strongest transferred streaming model reaches 17.9% against 72.3% for the authors' fine-tuned model, and people score 91.2.

## Key Limitations

Front camera only, six event families, clip-level splits and weak transfer to held-out alert families. Fine-tuned weights are outside the release.

## Use For

Calibrated alerting for user-specified driving conditions.
