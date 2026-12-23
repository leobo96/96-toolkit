---
name: add-skills
description: Use when new knowledge enters the organization — placing skills in their owning plugin and agents, folding a rule corpus into references, extracting from an external package, or adding one rule bullet to a skill (including PR review comments into rules).
argument-hint: <skill path | corpus folder | external package | the rule, in one sentence>
disable-model-invocation: true
---

Read `../../workflows/use-case-add-skills.yml` (relative to this command's folder) and run its steps in `depends_on` order, with the argument given to this command as input. The rules for those steps are in `../../skills/skills-organization-adding/SKILL.md`: read that file and follow it. If the workflow and those rules disagree, the rules win.
