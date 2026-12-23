---
name: add-skills
description: Use when new knowledge enters the organization — placing skills in their owning plugin and agents, folding a rule corpus into references, extracting from an external package, or adding one rule bullet to a skill (including PR review comments into rules).
argument-hint: <skill path | corpus folder | external package | the rule, in one sentence>
disable-model-invocation: true
---

Load the skill `dev-ex:skills-organization-adding`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-add-skills` workflow of the `dev-ex` plugin, as that skill says. It sits at `../../workflows/use-case-add-skills.yml` from the skill's base directory.

If that skill is not available, say that the `dev-ex` plugin must be installed (`claude plugin install dev-ex@96-toolkit`) and stop.
