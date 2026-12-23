---
name: backport
description: Use when the base branch must be merged back into the integration branch — runs the use-case-backport workflow.
disable-model-invocation: true
capabilities:
  inputs:
    - name: base_branch
      type: string
      required: true
      description: The base branch name
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Read `../../workflows/use-case-backport.yml` (relative to this command's folder) and run its steps in `depends_on` order, with the argument given to this command as input. The rules for those steps are in `../../skills/backport/SKILL.md`: read that file and follow it. Ask through ask-user before any step that merges, pushes to a shared branch or deletes. If the workflow and those rules disagree, the rules win.
