---
name: use-case-write-support-articles
description: "Use when the whole job of writing support-center articles from resolved tickets is asked. Runs the use-case-write-support-articles workflow."
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: support-article-writing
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

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-write-support-articles.yml` (from this skill's folder) in `depends_on` order.

# Write support articles

The rules live in the `support-article-writing` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
