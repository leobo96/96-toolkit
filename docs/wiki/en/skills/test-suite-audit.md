# test-suite-audit

## test-suite-audit

# test-suite-audit

Use when auditing or speeding up a test suite (strategy, CI speed, flaky tests, import-time slowness, scoring a large UI/e2e corpus), or when CI shows red UI/e2e specs after merges and the specs a merged change may have broken must be found.

Plugin: `qa`
User-invocable: false
Allowed tools: 

## Source
Location: `plugins/qa/skills/test-suite-audit`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/qa/skills/test-suite-audit/SKILL.md)
- [corpus-mode.md](../../../plugins/qa/skills/test-suite-audit/references/corpus-mode.md)
- [e2e-spec-drift.md](../../../plugins/qa/skills/test-suite-audit/references/e2e-spec-drift.md)
- [import-time-mode.md](../../../plugins/qa/skills/test-suite-audit/references/import-time-mode.md)
- [layer-placement-mode.md](../../../plugins/qa/skills/test-suite-audit/references/layer-placement-mode.md)
- [strategy-mode.md](../../../plugins/qa/skills/test-suite-audit/references/strategy-mode.md)
- [test-authoring-gate.md](../../../plugins/qa/skills/test-suite-audit/references/test-authoring-gate.md)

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
