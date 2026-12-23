---
name: triage-sentry-nonprod
description: Use when listing and triaging unresolved NON-PROD error-monitoring issues. Runs the use-case-triage-sentry-nonprod workflow.
argument-hint: "[window in days (default 7), or stage names to keep]"
disable-model-invocation: true
---

Read `../../workflows/use-case-triage-sentry-nonprod.yml` (relative to this command's folder) and run its steps in `depends_on` order, with the argument given to this command as input. The rules for those steps are in `../../skills/triage-sentry-nonprod/SKILL.md`: read that file and follow it. If the workflow and those rules disagree, the rules win.
