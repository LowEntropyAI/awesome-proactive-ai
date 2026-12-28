# Interactive Visual Gym: Evaluating Visual Interaction Models with Simulated Users in Interactive Worlds

[Paper](https://arxiv.org/abs/2611.08286) · [Code](https://github.com/SalesforceAIResearch/Interactive-Visual-Gym) · [Dataset](https://huggingface.co/datasets/michaelzch001/IVG-Bench) · First posted 2026-11-05 · Checked 2026-12-28. Author-reported evidence. No rerun.

## Why It Matters

A useful warning changes what the person does next. Replaying a fixed recording cannot capture that effect.

## Proactivity Signal

An assistant observes a simulated user completing a task, tracks execution errors and can offer corrective guidance during the session.

## Evaluation Setup

315 scenarios span cooking, household manipulation and phone interfaces. The authors also compare assistant preferences with 45 participants in the cooking simulator. The paper checks timely success, mistake detection and interaction quality against human preferences.

## Key Limitations

A simulator supplies the user’s mistakes and reactions. The task already establishes an assistance relationship.

## Use For

Testing whether corrective advice changes subsequent actions before a task expires.
