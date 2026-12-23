---
name: ship
description: Use when asked to ship or merge and clean up a PR — runs the use-case-ship workflow.
argument-hint: "[PR number, or empty = infer from current branch]"
disable-model-invocation: true
allowed-tools: ''
capabilities:
  inputs:
    - name: PR
      type: string
      required: false
      description: PR number
    - name: empty
      type: string
      required: false
      description: empty = infer from current branch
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

Read `../../workflows/use-case-ship.yml` (relative to this command's folder) and run its steps in `depends_on` order, with the argument given to this command as input. The rules for those steps are in `../../skills/ship/SKILL.md`: read that file and follow it. Ask through ask-user before any step that merges, pushes to a shared branch or deletes. If the workflow and those rules disagree, the rules win.
