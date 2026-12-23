---
name: retarget-branch
description: Use when a PR is CONFLICTING and must be rebased, or when a feature branch and its PR must move to another base — runs the use-case-retarget-branch workflow.
disable-model-invocation: true
capabilities:
  inputs:
    - name: pr_number
      type: string
      required: false
      description: PR number or empty to infer from current branch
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

Read `../../workflows/use-case-retarget-branch.yml` (relative to this command's folder) and run its steps in `depends_on` order, with the argument given to this command as input. The rules for those steps are in `../../skills/retarget-branch/SKILL.md`: read that file and follow it. Ask through ask-user before any step that merges, pushes to a shared branch or deletes. If the workflow and those rules disagree, the rules win.
