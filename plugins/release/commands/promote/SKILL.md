---
name: promote
description: Use when opening or updating a promotion draft PR between long-lived branches — runs the use-case-promote workflow.
argument-hint: '[integration | merged]   (default: base to release)'
disable-model-invocation: true
allowed-tools: ''
capabilities:
  inputs:
    - name: integration
      type: string
      required: false
      description: "integration | merged]   (default: base to release)"
  outputs:
    - name: draft
      type: string
      description: Draft content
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

Read `../../workflows/use-case-promote.yml` (relative to this command's folder) and run its steps in `depends_on` order, with the argument given to this command as input. The rules for those steps are in `../../skills/promote/SKILL.md`: read that file and follow it. Ask through ask-user before any step that merges, pushes to a shared branch or deletes. If the workflow and those rules disagree, the rules win.
