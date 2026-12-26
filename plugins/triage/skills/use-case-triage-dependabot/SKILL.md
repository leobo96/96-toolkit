---
name: use-case-triage-dependabot
description: Use when asked to triage open Dependabot PRs, giving one verdict per PR. Runs the use-case-triage-dependabot workflow.
user-invocable: false
argument-hint: "[PR numbers, or empty = every open Dependabot PR]"
capabilities:
  inputs:
    - name: PR
      type: string
      required: false
      description: PR numbers
    - name: empty
      type: string
      required: false
      description: empty = every open Dependabot PR
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: dependabot-triaging
      reason: Holds the rules for every step
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-triage-dependabot.yml` (from this skill's folder) in `depends_on` order.

# Triage dependabot

The rules live in the `dependabot-triaging` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
