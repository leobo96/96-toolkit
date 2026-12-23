---
name: triage-inbox
description: Use when asked to triage CI, error monitoring, support inbox and Linear inbox together. Opens tracker umbrella issue with 3-line TL;DR plus one table per inbox, root-causes every item, specs rest as related issues, then stops. Never implements.
argument-hint: "[--since 7d]"
disable-model-invocation: true
---

Read `../../workflows/use-case-triage-inbox.yml` (relative to this command's folder) and run its steps in `depends_on` order, with the argument given to this command as input. The rules for those steps are in `../../skills/triage-inbox/SKILL.md`: read that file and follow it. If the workflow and those rules disagree, the rules win.
