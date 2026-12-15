---
name: leo-use-case-prod-error-triage
description: Use when triaging unresolved PROD error-monitoring issues (ranked by user and revenue impact) and root-causing each one; investigation only, report-only. Fixing and resolving the issues is `leo-use-case-prod-error-resolution`.
argument-hint: "[error-monitoring issue ids, or empty = list the unresolved prod issues]"
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
    - name: error-monitoring
      type: string
      required: false
      description: error-monitoring issue ids
    - name: empty
      type: string
      required: false
      description: empty = list the unresolved prod issues
  outputs:
    - name: report
      type: string
      description: Structured report with outcome, findings, and recommendations
    - name: issue
      type: string
      description: Created or updated issue reference
  preconditions:
    - skill: leo-use-case-nonprod-error-triage
      reason: References leo-use-case-nonprod-error-triage in skill body
    - skill: leo-use-case-prod-error-resolution
      reason: References leo-use-case-prod-error-resolution in skill body
    - skill: error-monitor
      reason: Requires error-monitor dependency port
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Triage prod error-monitoring issues (investigation)

Input = `$ARGUMENTS` if given, else the unresolved error-monitoring issues of every `Prod environments` entry for the last 30 days (`references/triage-errors.md`, prod scope; non-prod is `leo-use-case-nonprod-error-triage`). Mechanics: `references/triage-sentry-prod-execution.md`.

**Report-only.** Never create a branch, worktree, PR or code, and never resolve, ignore or assign an issue unless the user asks this turn. Writing to the tracker is the triage umbrella's job, not this skill's.

## Steps
1. List and rank the issues (`references/triage-errors.md`).
2. Root-cause each cluster from the code and the events: what emits it, since when, who is hit, what the evidence proves and what is still a hypothesis (say so).
3. Class each finding (regression, flaky, log-only, data coverage, unclear) and name the outcome it points to: fix, defer, resolve, decision.
4. Hand the findings to `leo-use-case-prod-error-resolution` when the user wants them fixed.

## Output
Findings per cluster (one line each), the TL;DR table, then the ask-user. No per-issue essays in chat.

## Also covers
- **Triage error-monitoring issues:** listing and categorizing: `references/triage-errors.md`.
- **Error-monitoring tool specifics:** the triage notes of the `error-monitor` dependency's adapter (load it first).
