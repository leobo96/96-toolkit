# ci-failure-fixing

## ci-failure-fixing

# ci-failure-fixing

Use when CI is failing on a PR or branch, or when reading the advisory CI results of a pushed commit, diagnosing each failing shard in parallel, fixing only new failures and verifying on CI only. Argument `watch` only watches the running CI.

Plugin: `qa`
User-invocable: false
Allowed tools: ''

## Source
Location: `plugins/qa/skills/ci-failure-fixing`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/qa/skills/ci-failure-fixing/SKILL.md)
- [ci-diagnosis-execution.md](../../../plugins/qa/skills/ci-failure-fixing/references/ci-diagnosis-execution.md)
- [triage-sweep.md](../../../plugins/qa/skills/ci-failure-fixing/references/triage-sweep.md)
- [watch.md](../../../plugins/qa/skills/ci-failure-fixing/references/watch.md)
- [ci-failures.py](../../../plugins/qa/skills/ci-failure-fixing/scripts/ci-failures.py)

---

## Plugin: `qa`

**9 skill(s):**

- [`ci-failure-fixing`](skills/ci-failure-fixing.md)
- [`debug-bug-fix-verification`](skills/debug-bug-fix-verification.md)
- [`e2e-score-to-max`](skills/e2e-score-to-max.md)
- [`journey-walk`](skills/journey-walk.md)
- [`pre-launch-sweep`](skills/pre-launch-sweep.md)
- [`qa-agent-soul`](skills/qa-agent-soul.md)
- [`sign-off`](skills/sign-off.md)
- [`test-architecture-rules`](skills/test-architecture-rules.md)
- [`test-suite-audit`](skills/test-suite-audit.md)
