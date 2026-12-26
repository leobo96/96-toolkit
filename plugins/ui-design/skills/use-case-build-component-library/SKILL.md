---
name: use-case-build-component-library
description: "Use when a base component library has to be built because the design system gate found none. Runs the use-case-build-component-library workflow."
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: report
      type: string
      description: What was done, what was verified and what was not
  preconditions:
    - skill: component-library-agent-soul
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-build-component-library.yml` (from this skill's folder) in `depends_on` order.

# Build component library

The rules live in the `component-library-agent-soul` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
