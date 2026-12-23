---
name: add-rule
description: Use when adding one rule bullet to a skill, or turning PR review comments into rules — alias for the add-one-rule mode of the `skills-organization-adding` skill; see that skill for full rules, steps and output.
argument-hint: <the rule, in one sentence>
disable-model-invocation: true
---

Read `../../workflows/use-case-add-rule.yml` (relative to this command's folder) and run its steps in `depends_on` order, with the argument given to this command as input. The rules for those steps are in `../../skills/skills-organization-adding/SKILL.md`: read that file and follow it. Use its add-one-rule mode. If the workflow and those rules disagree, the rules win.
