---
name: triage-sentry-prod
description: Use when triaging unresolved PROD error-monitoring issues. Runs the use-case-triage-sentry-prod workflow.
argument-hint: "[error-monitoring issue ids, or empty = the findings in this conversation]"
disable-model-invocation: true
---

Read `../../workflows/use-case-triage-sentry-prod.yml` (relative to this command's folder) and run its steps in `depends_on` order, with the argument given to this command as input. The rules for those steps are in `../../skills/triage-sentry-prod/SKILL.md`: read that file and follow it. If the workflow and those rules disagree, the rules win.
