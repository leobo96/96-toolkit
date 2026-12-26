---
name: use-case-triage-sentry-prod
description: Use when triaging unresolved PROD error-monitoring issues. Runs the use-case-triage-sentry-prod workflow.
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
    - skill: use-case-triage-sentry-prod
      reason: References use-case-triage-sentry-prod in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-triage-sentry-prod.yml` (from this skill's folder) in `depends_on` order. These rules govern its steps and win on a conflict; a step naming this skill, or an alias of it, means these rules, so do not load it again.

# Triage prod error-monitoring issues (investigation)

Input = `$ARGUMENTS` if given, else the unresolved error-monitoring issues of every `Prod environments` entry for the last 30 days (`references/triage-errors.md`, prod scope; non-prod is `use-case-triage-sentry-nonprod`). Mechanics: `references/triage-sentry-prod-execution.md`.

**Report-only.** Never create a branch, worktree, PR or code, and never resolve, ignore or assign an issue unless the user asks this turn. Writing to the tracker is the triage umbrella's job, not this skill's.

## Steps
1. List and rank the issues (`references/triage-errors.md`).
2. Root-cause each cluster from the code and the events: what emits it, since when, who is hit, what the evidence proves and what is still a hypothesis (say so).
3. Class each finding (regression, flaky, log-only, data coverage, unclear) and name the outcome it points to: fix, defer, resolve, decision.
4. Hand the findings to `use-case-run-prod-error-resolution` when the user wants them fixed.

## Output
Findings per cluster (one line each), the TL;DR table, then the ask-user. No per-issue essays in chat.

## Also covers
- **Triage error-monitoring issues:** listing and categorizing: `references/triage-errors.md`.
- **Error-monitoring tool specifics:** the triage notes of the `error-monitor` dependency's adapter (load it first).
