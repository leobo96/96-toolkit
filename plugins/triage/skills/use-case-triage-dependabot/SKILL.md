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
    - skill: use-case-triage-dependabot
      reason: References use-case-triage-dependabot in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-triage-dependabot.yml` (from this skill's folder) in `depends_on` order. These rules govern its steps and win on a conflict; a step naming this skill, or an alias of it, means these rules, so do not load it again.

# Triage Dependabot PRs

see `references/triage-dependabot-execution.md`.

Print one verdict per open Dependabot PR. `$ARGUMENTS` = PR numbers, or empty for all. **Report-only:** never merge, approve, close, rebase, push or post `@dependabot` comments. Each row ends with ONE suggested command, printed and not run.

Values: the repo's vocabulary keys (the `repo-vocabulary` dependency): `Base branch`, `Integration branch` (Dependabot may target it; use it as `<target>` when set, else the Base branch), `Package manager`. The repo slug comes from `gh repo view --json nameWithOwner`.

## Guard rails

see `references/triage-dependabot-execution.md`.

## Steps

see `references/triage-dependabot-execution.md`.

## Output

First line `N PRs: x READY, y NEEDS-WORK, z BLOCK`, then one table, BLOCK rows first: `PR | Verdict | Deciding reason | Suggested command (not run)`. Under it, per PR, at most 5 bullets (leaks with the quoted pin reason, hazards, drift, the CI matrix). End with the single highest-value next action.
