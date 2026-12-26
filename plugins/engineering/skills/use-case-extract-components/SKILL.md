---
name: use-case-extract-components
description: Use when extracting reusable components or ui-designer tokens from an app codebase, consolidating duplicated UI, or setting up or restructuring a component library or ui-designer system (tokens, variants, a11y, Storybook, packaging, adoption). Runs the use-case-extract-components workflow.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: component-extracting
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-extract-components.yml` (from this skill's folder) in `depends_on` order.

# Extract components

The rules live in the `component-extracting` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
