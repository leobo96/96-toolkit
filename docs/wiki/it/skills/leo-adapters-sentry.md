# leo-adapters-sentry

## leo-adapters-sentry

# leo-adapters-sentry

Use when the repo's `Error monitoring` is Sentry and an error-monitor operation is needed: the CLI and REST commands that serve each port operation, the helper scripts for recurring queries, and the permissions.

Plugin: `leo-infra-adapters`
User-invocable: false
Allowed tools: 'Bash(*/leo-adapters-sentry/scripts/sentry-issues.sh:*), Bash(*/leo-adapters-sentry/scripts/sentry-issue.sh:*), Bash(*/leo-adapters-sentry/scripts/sentry-api.sh:*), Bash(*/leo-adapters-sentry/scripts/sentry-resolve.sh:*), Bash(sentry-cli organizations list:*), Bash(sentry-cli projects list:*)'

## Source
Location: `plugins/leo-infra-adapters/skills/leo-adapters-sentry`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](plugins/leo-infra-adapters/skills/leo-adapters-sentry/SKILL.md)
- [triage.md](plugins/leo-infra-adapters/skills/leo-adapters-sentry/references/triage.md)
- [sentry-api.sh](plugins/leo-infra-adapters/skills/leo-adapters-sentry/scripts/sentry-api.sh)
- [sentry-issue.sh](plugins/leo-infra-adapters/skills/leo-adapters-sentry/scripts/sentry-issue.sh)
- [sentry-issues.sh](plugins/leo-infra-adapters/skills/leo-adapters-sentry/scripts/sentry-issues.sh)
- [sentry-resolve.sh](plugins/leo-infra-adapters/skills/leo-adapters-sentry/scripts/sentry-resolve.sh)

---

## Plugin: `leo-infra-adapters`

**9 skill(s):**

- [`leo-adapters-airtable`](skills/leo-adapters-airtable.md)
- [`leo-adapters-claude-artifact`](skills/leo-adapters-claude-artifact.md)
- [`leo-adapters-intercom`](skills/leo-adapters-intercom.md)
- [`leo-adapters-launchdarkly`](skills/leo-adapters-launchdarkly.md)
- [`leo-adapters-linear`](skills/leo-adapters-linear.md)
- [`leo-adapters-posthog`](skills/leo-adapters-posthog.md)
- [`leo-adapters-sentry`](skills/leo-adapters-sentry.md)
- [`leo-adapters-slack`](skills/leo-adapters-slack.md)
- [`leo-adapters-vocabulary`](skills/leo-adapters-vocabulary.md)
