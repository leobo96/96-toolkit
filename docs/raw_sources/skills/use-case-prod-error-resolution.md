# use-case-prod-error-resolution

Use when findings from a prod error triage, audit or review need fixing (one umbrella PR with one sub-PR per fix, planning first and building only after the user says yes) or when error-monitoring issues must be resolved after a fix merged. Investigation is `use-case-triage-sentry-prod`.

Plugin: `application`
User-invocable: false
Allowed tools: ''

## Source
Location: `plugins/application/skills/use-case-prod-error-resolution`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](plugins/application/skills/use-case-prod-error-resolution/SKILL.md)
- [execute-umbrella.md](plugins/application/skills/use-case-prod-error-resolution/references/execute-umbrella.md)
- [resolve-in-monitor.md](plugins/application/skills/use-case-prod-error-resolution/references/resolve-in-monitor.md)