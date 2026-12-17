# use-case-prod-error-triage

## use-case-prod-error-triage

# use-case-prod-error-triage

Use when triaging unresolved PROD error-monitoring issues (ranked by user and revenue impact) and root-causing each one; investigation only, report-only. Fixing and resolving the issues is `use-case-prod-error-resolution`.

Plugin: `application`
User-invocable: false
Allowed tools: ''

## Source
Location: `plugins/application/skills/use-case-prod-error-triage`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/application/skills/use-case-prod-error-triage/SKILL.md)
- [triage-errors.md](../../../plugins/application/skills/use-case-prod-error-triage/references/triage-errors.md)
- [triage-sentry-prod-execution.md](../../../plugins/application/skills/use-case-prod-error-triage/references/triage-sentry-prod-execution.md)

---

## Plugin: `triage`

**6 skill(s):**

- [`use-case-nonprod-error-triage`](skills/use-case-nonprod-error-triage.md)
- [`use-case-prod-error-resolution`](skills/use-case-prod-error-resolution.md)
- [`use-case-prod-error-triage`](skills/use-case-prod-error-triage.md)
- [`use-case-triage-dependabot`](skills/use-case-triage-dependabot.md)
- [`use-case-triage-inbox`](skills/use-case-triage-inbox.md)
- [`use-case-triage-pr-comments`](skills/use-case-triage-pr-comments.md)
