---
name: use-case-prd-to-tracker-work
description: Use when a feature with a PRD page has to become or stay tracker work (milestones, macro issues, sub-issues, triage, due dates), or when the PRD page version changed and the tracker must follow. Runs the use-case-prd-to-tracker-work workflow.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: issue
      type: string
      description: Created or updated issue reference
  preconditions:
    - skill: prd-work-planning
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: true
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-prd-to-tracker-work.yml` (from this skill's folder) in `depends_on` order.

# Prd to tracker work

The rules live in the `prd-work-planning` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
