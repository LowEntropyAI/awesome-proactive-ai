# TickCUA: A Real-Time Computer-Use Agent with 0.2M Parameters

[Paper](https://arxiv.org/abs/2612.44286) · [Interactive demo](https://sunggukcha.github.io/tickcua/) · [Code](https://huggingface.co/sungguk/TickCUA-0.2M) · [Data](https://huggingface.co/datasets/sungguk/TickCUA-Boards) · First posted 2026-12-28 · Checked 2026-12-30. Author-reported results.

## Why It Matters

On a job board, a failure alert can disappear before the report button becomes available. A useful assistant must remember the alert, wait through a reorder and act on the right row when the interface permits it.

## Proactivity Signal

A standing command specifies which job matters, such as the first job to fail. The policy then sees only RGB screen frames. At each step it can wait or click. Locked controls, missing alerts and removed targets test when it should keep waiting.

## Evaluation Setup

The two histories in each pair reverse the alert order and end on the same screen. The first click must select the correct row in both histories within 600 ms of activation. On 512 new boards, the paper reports 5,991 successful pairs out of 6,144 across three fits (Section 5.3). In a separate live Chromium test, the primary policy waited on locked controls and missing alerts, but clicked in 12 of 96 target-replacement trials.

## Key Limitations

The user chooses one of four commands on a fixed-column interface. The test isolates action timing under that instruction. It leaves open how to infer a user's needs or decide whether unsolicited help is welcome.

## Use For

Pair a timing score with a check for premature actions. Keep the command and final screen fixed, then reverse the order of earlier events to test which evidence the agent used.
