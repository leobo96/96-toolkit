---
name: use-case-resume-e2e-audit
description: "Use when an e2e spec audit already under way has to be resumed: rebuild its state from the artifact votes, apply them and rescore. Runs the use-case-resume-e2e-audit workflow."
user-invocable: false
capabilities:
  inputs:
    - name: artifact
      type: string
      required: false
      description: Audit artifact link or slug
  outputs:
    - name: report
      type: string
      description: What was done, what was verified and what was not
  preconditions:
    - skill: e2e-score-raising
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: true
  eval:
    pass_criteria:
      - Skill completes without error
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-resume-e2e-audit.yml` (from this skill's folder) in `depends_on` order.

# Resume e2e audit

The rules live in the `e2e-score-raising` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
