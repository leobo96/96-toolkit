# merge-gating

## merge-gating

# merge-gating

Use when a PR is about to be merged or landed and a verdict is needed first. Decides per PR whether to auto-merge, ask a human to review or stop, with the reason and the person to ask. Report-only until the verdict is AUTO-MERGE.

Plugin: `platform`
User-invocable: false
Allowed tools: ''

## Source
Location: `plugins/platform/skills/merge-gating`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/platform/skills/merge-gating/SKILL.md)
- [merge-steps.md](../../../plugins/platform/skills/merge-gating/references/merge-steps.md)
- [verdict.md](../../../plugins/platform/skills/merge-gating/references/verdict.md)

---

## Plugin: `platform`

**8 skill(s):**

- [`releases-releasing`](skills/releases-releasing.md)
- [`merge-gating`](skills/merge-gating.md)
- [`migration-schema-persisting`](skills/migration-schema-persisting.md)
- [`platform-agent-soul`](skills/platform-agent-soul.md)
- [`pr-hygiene-gating`](skills/pr-hygiene-gating.md)
- [`use-case-checks-preflight`](skills/use-case-checks-preflight.md)
- [`satellite-app-linking`](skills/satellite-app-linking.md)
- [`sst-stage-operating`](skills/sst-stage-operating.md)
