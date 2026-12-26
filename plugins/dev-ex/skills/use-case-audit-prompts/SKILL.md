---
name: use-case-audit-prompts
description: Use when a person asks for the audit prompts job from start to finish. Runs the use-case-audit-prompts workflow.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: report
      type: string
      description: What was produced
  preconditions:
    - skill: prompt-auditing
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-audit-prompts.yml` (from this skill's folder) in `depends_on` order. These rules govern its steps and win on a conflict; a step naming this skill, or an alias of it, means these rules, so do not load it again.

# Audit prompts

The rules live in the `prompt-auditing` skill: load it and follow it. This skill only runs the job.
