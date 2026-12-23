---
name: plan-my-cycle
description: Use when running the `cycle-planning` skill by command (plan the current cycle, page in the user's language). Alias for that skill. See the skill for full rules, steps and output.
argument-hint: "[--team KEY] [--cycle active|next] [--lang it|en] [--week] [--publish]"
disable-model-invocation: true
---

Read `../../workflows/use-case-plan-my-cycle.yml` (relative to this command's folder) and run its steps in `depends_on` order, with the argument given to this command as input. The rules for those steps are in `../../skills/plan-my-cycle/SKILL.md`: read that file and follow it. If the workflow and those rules disagree, the rules win.
