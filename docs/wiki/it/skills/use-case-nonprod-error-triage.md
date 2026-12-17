# use-case-nonprod-error-triage

## use-case-nonprod-error-triage

# use-case-nonprod-error-triage

Use when listing and triaging unresolved NON-PROD error-monitoring issues (staging, dev, personal stages), grouped by stage then category, to catch regressions before promotion; report-only. Prod is `use-case-prod-error-triage`.

Plugin: `application`
User-invocable: false
Allowed tools: 

## Source
Location: `plugins/application/skills/use-case-nonprod-error-triage`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/application/skills/use-case-nonprod-error-triage/SKILL.md)

---

## Plugin: `triage`

**6 skill(s):**

- [`use-case-nonprod-error-triage`](skills/use-case-nonprod-error-triage.md)
- [`use-case-prod-error-resolution`](skills/use-case-prod-error-resolution.md)
- [`use-case-prod-error-triage`](skills/use-case-prod-error-triage.md)
- [`use-case-triage-dependabot`](skills/use-case-triage-dependabot.md)
- [`use-case-triage-inbox`](skills/use-case-triage-inbox.md)
- [`use-case-triage-pr-comments`](skills/use-case-triage-pr-comments.md)
