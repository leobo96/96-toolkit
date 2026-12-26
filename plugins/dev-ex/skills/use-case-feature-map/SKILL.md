---
name: use-case-feature-map
description: "Use when the whole job is asked: reading, building or updating the map from user-facing features to routes, modules, data, events, specs and owners. Runs the use-case-feature-map workflow."
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: report
      type: string
      description: What was done, what was verified and what was not
  preconditions:
    - skill: feature-mapping
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-feature-map.yml` (from this skill's folder) in `depends_on` order.

# Feature map

The rules live in the `feature-mapping` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
