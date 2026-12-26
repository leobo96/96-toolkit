---
name: dependabot-triaging
description: "Use when giving a verdict on an open Dependabot PR: the checks, the script and the output format."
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
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

# Dependabot triaging

Asked to do the whole job (not loaded only for its rules): run `../../workflows/use-case-triage-dependabot.yml` (from this skill's folder) in `depends_on` order; a step naming this skill means these rules.

see `references/triage-dependabot-execution.md`.

Print one verdict per open Dependabot PR. `$ARGUMENTS` = PR numbers, or empty for all. **Report-only:** never merge, approve, close, rebase, push or post `@dependabot` comments. Each row ends with ONE suggested command, printed and not run.

Values: the repo's vocabulary keys (the `repo-vocabulary` dependency): `Base branch`, `Integration branch` (Dependabot may target it; use it as `<target>` when set, else the Base branch), `Package manager`. The repo slug comes from `gh repo view --json nameWithOwner`.

## Guard rails

see `references/triage-dependabot-execution.md`.

## Steps

see `references/triage-dependabot-execution.md`.

## Output

First line `N PRs: x READY, y NEEDS-WORK, z BLOCK`, then one table, BLOCK rows first: `PR | Verdict | Deciding reason | Suggested command (not run)`. Under it, per PR, at most 5 bullets (leaks with the quoted pin reason, hazards, drift, the CI matrix). End with the single highest-value next action.
