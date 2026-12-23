---
name: find-enforcement-opportunities
description: Use when looking for skill rules that a Grit lint rule or a post-edit hook could enforce, measuring existing hits and proposing the cheapest enforcement; report only, writes nothing.
argument-hint: '[skill name | "all"]'
disable-model-invocation: true
---

Read `../../workflows/use-case-find-enforcement-opportunities.yml` (relative to this command's folder) and run its steps in `depends_on` order, with the argument given to this command as input. The rules for those steps are in `../../skills/enforcement-opportunities-finding/SKILL.md`: read that file and follow it. If the workflow and those rules disagree, the rules win.
