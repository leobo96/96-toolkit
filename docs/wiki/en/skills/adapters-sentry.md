# adapters-sentry

## adapters-sentry

# adapters-sentry

Use when the repo's `Error monitoring` is Sentry and an error-monitor operation is needed: the CLI and REST commands that serve each port operation, the helper scripts for recurring queries, and the permissions.

Plugin: `adapters`
User-invocable: false
Allowed tools: 'Bash(*/adapters-sentry/scripts/sentry-issues.sh:*), Bash(*/adapters-sentry/scripts/sentry-issue.sh:*), Bash(*/adapters-sentry/scripts/sentry-api.sh:*), Bash(*/adapters-sentry/scripts/sentry-resolve.sh:*), Bash(sentry-cli organizations list:*), Bash(sentry-cli projects list:*)'

## Source
Location: `plugins/adapters/skills/adapters-sentry`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/adapters/skills/adapters-sentry/SKILL.md)
- [triage.md](../../../plugins/adapters/skills/adapters-sentry/references/triage.md)
- [sentry-api.sh](../../../plugins/adapters/skills/adapters-sentry/scripts/sentry-api.sh)
- [sentry-issue.sh](../../../plugins/adapters/skills/adapters-sentry/scripts/sentry-issue.sh)
- [sentry-issues.sh](../../../plugins/adapters/skills/adapters-sentry/scripts/sentry-issues.sh)
- [sentry-resolve.sh](../../../plugins/adapters/skills/adapters-sentry/scripts/sentry-resolve.sh)

---

## Plugin: `adapters`

**9 skill(s):**

- [`adapters-airtable`](skills/adapters-airtable.md)
- [`adapters-claude-artifact`](skills/adapters-claude-artifact.md)
- [`adapters-intercom`](skills/adapters-intercom.md)
- [`adapters-launchdarkly`](skills/adapters-launchdarkly.md)
- [`adapters-linear`](skills/adapters-linear.md)
- [`adapters-posthog`](skills/adapters-posthog.md)
- [`adapters-sentry`](skills/adapters-sentry.md)
- [`adapters-slack`](skills/adapters-slack.md)
- [`adapters-vocabulary`](skills/adapters-vocabulary.md)
