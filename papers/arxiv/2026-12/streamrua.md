# StreamRUA: Full-Duplex Streaming Robot-Use Agents

[Paper](https://arxiv.org/abs/2612.26902) · [Code](https://github.com/synsis/StreamRUA) · First posted 2026-12-16 · Checked 2026-12-28. Author-reported evidence. No rerun.

## Why It Matters

An assistant may keep executing an outdated command even after a person steps in.

## Proactivity Signal

Local checks compare buffered actions with the latest scene and override state before sending each command to a controller.

## Evaluation Setup

The authors report 187 tasks across three simulators in the abstract and measures override latency under dynamic perturbations at 20 Hz.

## Key Limitations

A human supplies the override. Simulator latency omits the physical stopping distance of a deployed robot.

## Use For

Measuring how quickly a robot releases control when a person intervenes.
