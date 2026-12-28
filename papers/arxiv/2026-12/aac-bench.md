# AAC-BENCH: Benchmarking Audio as Context for Proactive Voice Agents

[Paper](https://arxiv.org/abs/2612.40235) · [Project](https://hieugiaosu.github.io/AAC-Bench/) · [Dataset](https://huggingface.co/datasets/ML4USpeech/AAC-Bench) · First posted 2026-12-24 · Checked 2026-12-28. AAMAS 2027 Findings per the authors’ arXiv record. Author-reported evidence. No rerun.

## Why It Matters

An agent might recognize an environmental sound on demand yet fail to use it while someone is talking.

## Proactivity Signal

The same situation can call for speech or restraint depending on environmental audio. The user need not ask about the sound.

## Evaluation Setup

Across 2,254 synthesized scenes from 168 scenarios the authors contrast heard context with textual descriptions. Gemini 3.8 Live drops from 82.9 to 45.8 AAC-F1 when it has to listen.

## Key Limitations

The scenarios use constructed sound mixtures. A text description also removes uncertainty about the event.

## Use For

Separating missed acoustic evidence from a bad decision after recognizing it.
