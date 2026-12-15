---
name: leo-use-case-create-feature
description: Use when the person asks for a new feature, capability, or end-user-facing change that does not exist yet; request type = create feature.
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: leo-ux-researcher
      reason: References leo-ux-researcher in skill body
    - skill: leo-ui-designer
      reason: References leo-ui-designer in skill body
    - skill: leo-eng
      reason: References leo-eng in skill body
    - skill: leo-pm-reviewer
      reason: References leo-pm-reviewer in skill body
    - skill: leo-ui-designer-reviewer
      reason: References leo-ui-designer-reviewer in skill body
    - skill: leo-eng-reviewer
      reason: References leo-eng-reviewer in skill body
  effects:
    - writes_file: true
      paths:
        - <skill-specific>
      reason: Skill description indicates writing or creating content
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Request type: create feature

A create feature request adds a capability the product does not have: a new screen, endpoint, schema, persisted shape, external dependency, or user-visible flow.

## When to use

- The person asks to build something new that does not exist yet.
- There is an open design question, a spec to decide, or multiple surfaces to coordinate.

## Sizing and routing

- **Tier S** does not apply to create feature: a new capability is never mechanical three-file work. Escalate to tier M or L.
- **Tier M** when one module/package adds a known capability with no open design question: the 5-bullet plan (scope, architecture + one alternative, behavior change, tests, PR split), one coder run impersonated by default, one engineering reviewer pass when the diff is risky.
- **Tier L** when there is an open design question, multiple modules, or schema/persisted shape change: `superpowers:brainstorming` → spec → `superpowers:writing-plans` → person's go-ahead → `superpowers:subagent-driven-development` or `executing-plans`; per-task reviews and a final whole-branch review through `code-reviewer` (independence). Tier L plans with 2+ PRs ship as one umbrella.

## Create feature flow (tier L)

1. Specs (`leo-ux-researcher`): decide the PRD from the request.
2. Specs review (`leo-pm-reviewer`): score the PRD.
3. Visual-design completeness (`leo-ui-designer-reviewer`): completeness verdict.
4. Design canvas (`leo-ui-designer`): canvas spec.
5. Design canvas review: audit report.
6. Design prototype (optional): artifact + ledger.
7. Code (`leo-eng`): implemented code.
8. Code review (`leo-eng-reviewer`): convention + load-speed findings.
9. Ship gate: QA → security → platform release.

Bugfixes do not enter this flow: route them straight to QA via the bugfix request type.

## Consent boundary

This skill edits source files only; it does not commit, push, or deploy. Ask before opening a PR or pushing to origin/main.

## Report, in this order

1. Status line first: `DONE`, `DONE_WITH_CONCERNS`, `BLOCKED` or `NEEDS_CONTEXT`, one line of why when not `DONE`, opening with the tier line.
2. Deviation from the brief or plan, if any.
3. Commit hashes and files changed (if any).
4. Checks run and specs written/changed with results.
5. Anything unverified or risky, and what was not built.
