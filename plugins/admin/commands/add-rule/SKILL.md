---
name: add-rule
description: Use when adding one rule bullet to a skill, or turning PR review comments into rules — alias for the add-one-rule mode of the `skills-organization-adding` skill; see that skill for full rules, steps and output.
argument-hint: <the rule, in one sentence>
disable-model-invocation: true
---

Load the skill `dev-ex:use-case-add-rule`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-add-rule` workflow of the `dev-ex` plugin, as that skill says. It sits at `../../workflows/use-case-add-rule.yml` from the skill's base directory.

If that skill is not available, say that the `dev-ex` plugin must be installed (`claude plugin install dev-ex@96-toolkit`) and stop.
