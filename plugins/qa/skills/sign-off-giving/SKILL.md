---
name: sign-off-giving
description: Use when asked to sign off a PR before shipping to prod — independent QA verification that the change is tested, verified, and safe to release. Blocks ship until QA signs off.
argument-hint: '[PR number or branch]'
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
    - name: PR
      type: string
      required: false
      description: PR number
    - name: branch
      type: string
      required: false
      description: branch
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: use-case-ci-failure-fixing
      reason: References use-case-ci-failure-fixing in skill body
    - skill: test-architecture-rules
      reason: References test-architecture-rules in skill body
    - skill: journey-walking
      reason: References journey-walking in skill body
    - skill: verification-bug-fixing
      reason: References verification-bug-fixing in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# QA sign-off gate

Independent QA verification that runs before the merge step merges a PR to prod. QA does not write code — it verifies that the coder's work is complete, tested, and safe to release.

## Sign-off checklist

Before signing off, QA verifies each item:

1. **Verification complete:** for a bug fix, `verification-bug-fixing` has been run (root cause found, fix verified, failing test written first); for any other change, the evidence is fresh and covers the final diff
2. **Test layers correct:** `test-architecture-rules` layer rules followed — static → unit → UI, one layer per behavior, no component tests over stories
3. **E2E coverage:** Critical journeys have Playwright specs; UI changes update or add e2e specs that cover them
4. **No flaky tests:** No silent-pass guards, no `toHaveBeenCalledWith` on UI tests, no observability spying
5. **CI green:** `use-case-ci-failure-fixing` has resolved any CI failures; no red checks remain. A draft PR with no run yet is reported as CI pending, not blocked: the merge gate requires the green run
6. **Typecheck clean:** Root typecheck passes on affected packages

## Output

- **Head:** every verdict names the commit SHA it reviewed.
- **PASS:** QA signs off — the merge step may proceed to merge and promote
- **BLOCK:** QA blocks — lists concrete defects as `path:line | kind | one-line fix`, coder fixes and re-requests sign-off

QA never merges, never pushes, never marks a PR ready. The sign-off is advisory; the merge step (platform) makes the merge decision.

For a launch or a release that ships UI, run the launch readiness first and attach its verdict to the sign-off.

A feature with a purchase, redeem, sign-up, invite or transactional email also needs `journey-walking`; attach its `Journey walk:` line to the sign-off, and BLOCK on a broken row or an unwalked payment, sign-up or redeem row.

A change touching auth, record ownership, personal data, headers, an integration or a dependency also needs the security gate (plugin the security assurance); QA does not check those.


## Independence

## Independence

- A fresh session is independent by default; spawning an extra subagent is not required for reviews.

## References
- Coverage of the diff, regression rule, red-suite triage: `references/coverage-audit.md`.
- A plan or PRD exists: `references/plan-completion-audit.md`.
