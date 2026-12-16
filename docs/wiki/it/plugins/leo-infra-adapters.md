# leo-infra-adapters

## leo-infra-adapters

# leo-infra-adapters (0.1.0)

Real adapter skills for outside systems: one adapter per product (Linear, Intercom, Sentry, LaunchDarkly, Slack, Airtable). Linked to leo-domain-management; leo-domain-management is the only caller.

Source: `./plugins/leo-infra-adapters`

## Skills (9)

- [`leo-adapters-airtable`](skills/leo-adapters-airtable/) — Use when a skill needs to read or change Airtable bases, tables or records with the Airtable REST API through `curl` and no Airtable MCP: the token, the endpoint per operation, and the permissions.
- [`leo-adapters-claude-artifact`](skills/leo-adapters-claude-artifact/) — Use when a skill has a finished HTML page (a plan, a report) and must publish it as a Claude artifact, update one it published before, or read one back, without naming the tool: the operations, their order and the limits.
- [`leo-adapters-intercom`](skills/leo-adapters-intercom/) — Use when the repo's `Support inbox` is Intercom and a support-inbox operation is needed: which Intercom CLI (`fin`) command serves each port operation, signing in with an access token, and the permissions.
- [`leo-adapters-launchdarkly`](skills/leo-adapters-launchdarkly/) — Use when the repo uses LaunchDarkly feature flags and a flag must be read or changed: the `ldcli` commands, the helper scripts, the permissions, and why a progressive rollout does not fit a flag that carries a number.
- [`leo-adapters-linear`](skills/leo-adapters-linear/) — Use when the repo's `Tracker` is Linear and a tracker operation is needed: which `linear` CLI command serves each port operation, the helper scripts for recurring queries, and the permissions.
- [`leo-adapters-posthog`](skills/leo-adapters-posthog/) — Use when the repo's `Analytics` is PostHog and an analytics operation is needed: which `posthog` CLI command serves each port operation, helper scripts, and permissions.
- [`leo-adapters-sentry`](skills/leo-adapters-sentry/) — Use when the repo's `Error monitoring` is Sentry and an error-monitor operation is needed: the CLI and REST commands that serve each port operation, the helper scripts for recurring queries, and the permissions.
- [`leo-adapters-slack`](skills/leo-adapters-slack/) — Use when a skill needs to read Slack channels or threads, search messages or post one, with the Slack Web API through `curl` and no Slack MCP: the token, the method per operation, and the permissions.
- [`leo-adapters-vocabulary`](skills/leo-adapters-vocabulary/) — Use when a skill or agent names an adapter-specific concept such as the Linear CLI command, the Sentry API endpoint, the Intercom access token, or any adapter-specific key, or when a key it needs is not defined in the adapter vocabulary.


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
