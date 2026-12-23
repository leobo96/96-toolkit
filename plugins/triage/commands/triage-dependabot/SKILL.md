---
name: triage-dependabot
description: Use when asked to triage open Dependabot PRs, giving one verdict per PR. Runs the use-case-triage-dependabot workflow.
argument-hint: "[PR numbers, or empty = every open Dependabot PR]"
disable-model-invocation: true
---

Read `../../workflows/use-case-triage-dependabot.yml` (relative to this command's folder) and run its steps in `depends_on` order, with the argument given to this command as input. The rules for those steps are in `../../skills/triage-dependabot/SKILL.md`: read that file and follow it. If the workflow and those rules disagree, the rules win.
