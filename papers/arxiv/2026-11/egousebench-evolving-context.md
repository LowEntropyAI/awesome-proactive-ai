# EgoUseBench: Benchmarking Computer-Use Agents under Evolving First-Person Contexts

[Paper](https://arxiv.org/abs/2611.34466) · [Dataset](https://huggingface.co/datasets/yurun-chen/EgoUseBench) · First posted 2026-11-25 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

A computer-use agent grounded in what the user sees must notice when new observations change what the task should be.

## Proactivity Signal

A browser agent completes a user-requested task grounded in first-person video; requirements change mid-task, new observations invalidate earlier choices, and the agent may ask which object is meant.

## Evaluation Setup

693 tasks built from 74+ hours of recordings, fixed human-reviewed clarification replies and six models. Mean success drops from 86.1% in plain computer use to 64.2% offline and 63.4% online first-person use; online success ranges from 39.0% to 87.0%.

## Key Limitations

Fixed replies, frozen websites and 1 FPS replay rather than live use. The GitHub repository is unavailable; the dataset is not linked from the paper.

## Use For

Testing whether agents revise or clarify a task as first-person context evolves.
