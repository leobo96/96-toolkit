---
name: triage-sentry-nonprod
description: Use when listing and triaging unresolved NON-PROD error-monitoring issues. Runs the use-case-nonprod-error-triage workflow.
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
    - skill: use-case-nonprod-error-triage
      reason: References use-case-nonprod-error-triage in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Read `../../workflows/use-case-nonprod-error-triage.yml` (relative to this skill's folder) and run its steps in `depends_on` order, passing the argument given to this command as its input. The rules below govern its steps.

# Triage non-prod error-monitoring issues

Run `use-case-prod-error-triage` with the **non-prod** scope: the `Non-prod environments` keys, minus `Excluded projects`. Ask which stages matter before ranking, because personal sandboxes are mostly noise. `$ARGUMENTS`: a number = the window in days (default 7); stage names = the stages to keep. Tool specifics: `use-case-prod-error-triage`.

1. **Run it.** When the repo sets a `Triage script`, run it for the non-prod scope and relay its table; otherwise follow `references/triage-errors.md` "Run it" steps 2 to 4.
2. **Rank per its "Non-prod" rule:** group by stage, then category. Say loudly any staging error that is absent from prod, because it is a likely pre-promotion regression. Test-data crashes, half-finished features and other people's personal stages are low.
3. **Read-only.** Never resolve, ignore or assign unless the user asks this turn. A fix for a finding goes through `use-case-run-prod-error-resolution` (plan, then the umbrella after the go).

## Output

The table and a rollup in under a minute: no per-issue essays, no closing offer to dig deeper.
