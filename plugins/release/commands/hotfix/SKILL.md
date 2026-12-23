---
name: hotfix
description: Use when a fix must reach production without waiting for the next integration-to-base promotion — runs the use-case-hotfix workflow.
allowed-tools: ''
disable-model-invocation: true
capabilities:
  inputs:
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

Read `../../workflows/use-case-hotfix.yml` (relative to this command's folder) and run its steps in `depends_on` order, with the argument given to this command as input. The rules for those steps are in `../../skills/hotfix/SKILL.md`: read that file and follow it. Ask through ask-user before any step that merges, pushes to a shared branch or deletes. If the workflow and those rules disagree, the rules win.
