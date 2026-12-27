# qa

## qa

# qa (1.0.0)

QA skills: independent verification, journey walks, CI failure fixing, bug-fix verification, test architecture and suite audits, e2e scoring, pre-launch sweep and the sign-off gate.

Source: `./plugins/qa`

## Skills (8)

- [`e2e-score-raising`](skills/e2e-score-raising.md) — Use when scoring or raising Playwright e2e specs on the five-criteria rubric: checking edits before a test run, what worked, and when agents pay off.
- [`journey-walking`](skills/journey-walking.md) — Use when a feature with a purchase, redeem, sign-up, invite or transactional email is planned, finished or about to be promoted; walks every persona from each entry point to its end state on a deployed stage. Report-only.
- [`qa-agent-soul`](skills/qa-agent-soul.md) — Use when verifying before completion — QA sign-off, test audits, journey walks, pre-launch sweeps, CI fixes
- [`sign-off-giving`](skills/sign-off-giving.md) — Use when asked to sign off a PR before shipping to prod — independent QA verification that the change is tested, verified, and safe to release. Blocks ship until QA signs off.
- [`test-architecture-rules`](skills/test-architecture-rules.md) — Use when writing, reviewing or restructuring tests - vitest, Playwright UI/e2e specs, spies and mocks, choosing the test layer, or converting a file from interaction assertions (toHaveBeenCalledWith) to result assertions. Result-over-interaction and layer rules.
- [`test-suite-auditing`](skills/test-suite-auditing.md) — Use when auditing or speeding up a test suite (strategy, CI speed, flaky tests, import-time slowness, scoring a large UI/e2e corpus), or when CI shows red UI/e2e specs after merges and the specs a merged change may have broken must be found.
- [`ui-done-rules`](skills/ui-done-rules.md) — Use when a user-visible change is about to be called done or go into a PR - pages, drawers, components, emails and transactional texts.
- [`verification-bug-fixing`](skills/verification-bug-fixing.md) — Use when asked to fix or investigate a bug or failing test, to prove something exists, is still used or is gone (a repo-wide search, logs, data), or before claiming work is done, fixed or passing (typecheck, lint, tests, UI checks).

## Agents (1)

- [`qa`](agents/qa.md) — QA agent: independent verification before completion, test architecture and audits, journey walks, pre-launch sweeps, CI failure fixing and the QA sign-off gate before ship. Verifies the coder's work; never writes product code and never signs off its own changes.


---

## Plugin: `qa`

**8 skill(s):**

- [`e2e-score-raising`](skills/e2e-score-raising.md)
- [`journey-walking`](skills/journey-walking.md)
- [`qa-agent-soul`](skills/qa-agent-soul.md)
- [`sign-off-giving`](skills/sign-off-giving.md)
- [`test-architecture-rules`](skills/test-architecture-rules.md)
- [`test-suite-auditing`](skills/test-suite-auditing.md)
- [`ui-done-rules`](skills/ui-done-rules.md)
- [`verification-bug-fixing`](skills/verification-bug-fixing.md)
