# A Proactive Longitudinal Clinical Agent for ICU Monitoring

[Paper](https://arxiv.org/abs/2611.37906) · [Code](https://github.com/MAGIC-AI4Med/ICUGuardian) · First posted 2026-11-27 · Checked 2026-12-10. Paper and accessible artifact listings reviewed; no rerun.

## Why It Matters

Bedside alarms fire often and explain little, leaving clinicians to re-review the same patient record.

## Proactivity Signal

Clinicians state free-text monitoring targets; each hour a multi-agent system with chronological clinical memory decides whether each target warrants an alert and suppresses repeats. It also answers clinician questions.

## Evaluation Setup

Time-gated replay over MIMIC-IV, eICU-CRD and NWICU: 100 stays, 7,742 hourly decision points and 442 reference events, against rules, classic models and five single-agent LLMs. Intervention recall rises from 54.1% to 78.7% with 43.9% fewer alerts than a single GPT-5.5 agent, and three ICU physicians judged 82.6% of alert times appropriate.

## Key Limitations

Retrospective replay cannot show how alerts change care; 100 enriched stays and three physicians; no prospective deployment. The linked repository holds only a title README.

## Use For

Memory-backed alerting and repeat suppression for clinician-set monitoring targets.
