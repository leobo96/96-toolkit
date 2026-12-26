---
name: error-triaging
description: Use when ranking, root-causing or classing unresolved error-monitoring issues, PROD or NON-PROD.
user-invocable: false
argument-hint: "[error-monitoring issue ids, or empty = the findings in this conversation]"
capabilities:
  inputs:
    - name: error-monitoring
      type: string
      required: false
      description: error-monitoring issue ids
    - name: empty
      type: string
      required: false
      description: empty = the findings in this conversation
  outputs:
    - name: issue
      type: string
      description: Created or updated issue reference
  preconditions:
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

# Error triaging

Asked to do a whole job (not loaded only for its rules), run its workflow in `depends_on` order (paths from this skill's folder):

- triage sentry nonprod: `../../workflows/use-case-triage-sentry-nonprod.yml`
- triage sentry prod: `../../workflows/use-case-triage-sentry-prod.yml`

A step naming this skill means these rules.

Two jobs share this skill: **Prod** and **Non-prod**. Follow only the section of the environment asked.

# Prod

Input = `$ARGUMENTS` if given, else the unresolved error-monitoring issues of every `Prod environments` entry for the last 30 days (`references/triage-errors.md`, prod scope; non-prod is the "Non-prod" section below). Mechanics: `references/triage-sentry-prod-execution.md`.

**Report-only.** Never create a branch, worktree, PR or code, and never resolve, ignore or assign an issue unless the user asks this turn. Writing to the tracker is the triage umbrella's job, not this skill's.

## Steps
1. List and rank the issues (`references/triage-errors.md`).
2. Root-cause each cluster from the code and the events: what emits it, since when, who is hit, what the evidence proves and what is still a hypothesis (say so).
3. Class each finding (regression, flaky, log-only, data coverage, unclear) and name the outcome it points to: fix, defer, resolve, decision.
4. Hand the findings to `../../workflows/use-case-run-prod-error-resolution.yml` when the user wants them fixed.

## Output
Findings per cluster (one line each), the TL;DR table, then the ask-user. No per-issue essays in chat.

## Also covers
- **Triage error-monitoring issues:** listing and categorizing: `references/triage-errors.md`.
- **Error-monitoring tool specifics:** the triage notes of the `error-monitor` dependency's adapter (load it first).

# Non-prod


Triage like the prod triage, with the **non-prod** scope: the `Non-prod environments` keys, minus `Excluded projects`. Ask which stages matter before ranking, because personal sandboxes are mostly noise. `$ARGUMENTS`: a number = the window in days (default 7); stage names = the stages to keep. Tool specifics: the triage notes of the `error-monitor` dependency's adapter.

1. **Run it.** When the repo sets a `Triage script`, run it for the non-prod scope and relay its table; otherwise follow `references/triage-errors.md` "Run it" steps 2 to 4.
2. **Rank per its "Non-prod" rule:** group by stage, then category. Say loudly any staging error that is absent from prod, because it is a likely pre-promotion regression. Test-data crashes, half-finished features and other people's personal stages are low.
3. **Read-only.** Never resolve, ignore or assign unless the user asks this turn. A fix for a finding goes through `use-case-run-prod-error-resolution` (plan, then the umbrella after the go).

## Output

The table and a rollup in under a minute: no per-issue essays, no closing offer to dig deeper.
