---
name: use-case-triage-sentry-nonprod
description: Use when listing and triaging unresolved NON-PROD error-monitoring issues. Runs the use-case-triage-sentry-nonprod workflow.
user-invocable: false
argument-hint: "[window in days (default 7), or stage names to keep]"
capabilities:
  inputs:
    - name: window
      type: string
      required: false
      description: window in days (default 7)
    - name: stage
      type: string
      required: false
      description: stage names to keep
  outputs:
    - name: issue
      type: string
      description: Created or updated issue reference
  preconditions:
    - skill: use-case-triage-sentry-nonprod
      reason: References use-case-triage-sentry-nonprod in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-triage-sentry-nonprod.yml` (from this skill's folder) in `depends_on` order. These rules govern its steps and win on a conflict; a step naming this skill, or an alias of it, means these rules, so do not load it again.

# Triage non-prod error-monitoring issues

Triage like the prod triage, with the **non-prod** scope: the `Non-prod environments` keys, minus `Excluded projects`. Ask which stages matter before ranking, because personal sandboxes are mostly noise. `$ARGUMENTS`: a number = the window in days (default 7); stage names = the stages to keep. Tool specifics: the triage notes of the `error-monitor` dependency's adapter.

1. **Run it.** When the repo sets a `Triage script`, run it for the non-prod scope and relay its table; otherwise follow `references/triage-errors.md` "Run it" steps 2 to 4.
2. **Rank per its "Non-prod" rule:** group by stage, then category. Say loudly any staging error that is absent from prod, because it is a likely pre-promotion regression. Test-data crashes, half-finished features and other people's personal stages are low.
3. **Read-only.** Never resolve, ignore or assign unless the user asks this turn. A fix for a finding goes through `use-case-run-prod-error-resolution` (plan, then the umbrella after the go).

## Output

The table and a rollup in under a minute: no per-issue essays, no closing offer to dig deeper.
