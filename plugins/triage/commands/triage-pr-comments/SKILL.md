---
name: triage-pr-comments
description: Use when asked to triage the comments on your own PRs and tracker issues. Runs the use-case-triage-pr-comments workflow.
argument-hint: "[repo (default: current)] [--since 14d]"
disable-model-invocation: true
---

Read `../../workflows/use-case-triage-pr-comments.yml` (relative to this command's folder) and run its steps in `depends_on` order, with the argument given to this command as input. The rules for those steps are in `../../skills/triage-pr-comments/SKILL.md`: read that file and follow it. If the workflow and those rules disagree, the rules win.
