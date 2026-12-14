---
name: leo-repo-ui-design-design-system-triage
description: Use when routing labelled new parts to triage — each labelled part reaches the design-system owner, who decides whether a component changes.
user-invocable: false
---
# Design-system triage

Only new parts reach triage, each with a label (`name`, `job`, `why`, optional `base`).

## Output shape

Triage entry per labelled new part: part name and job, why no existing component fit, base component (if any), decision (accept/fold/reject).

## Rules

- Only labelled new parts reach triage — unlabelled parts fail CMP-03
- Each triage entry has one label; the design-system owner decides
