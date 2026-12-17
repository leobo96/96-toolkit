# adapters (0.1.0)

Real adapter skills for outside systems: one adapter per product (Linear, Intercom, Sentry, LaunchDarkly, Slack, Airtable). Linked to management; management is the only caller.

Source: `./plugins/adapters`

## Skills (9)

- [`adapters-airtable`](skills/adapters-airtable/) — Use when a skill needs to read or change Airtable bases, tables or records with the Airtable REST API through `curl` and no Airtable MCP: the token, the endpoint per operation, and the permissions.
- [`adapters-claude-artifact`](skills/adapters-claude-artifact/) — Use when a skill has a finished HTML page (a plan, a report) and must publish it as a Claude artifact, update one it published before, or read one back, without naming the tool: the operations, their order and the limits.
- [`adapters-local-artifact`](skills/adapters-local-artifact/) — Use when the repo's `Artifacts` is Local file, or the hosted artifact host is not connected, and a skill has a finished HTML page that must still reach the person: writes it as a self-contained file in the artifacts folder and reports the absolute path.
- [`adapters-intercom`](skills/adapters-intercom/) — Use when the repo's `Support inbox` is Intercom and a support-inbox operation is needed: which Intercom CLI (`fin`) command serves each port operation, signing in with an access token, and the permissions.
- [`adapters-launchdarkly`](skills/adapters-launchdarkly/) — Use when the repo uses LaunchDarkly feature flags and a flag must be read or changed: the `ldcli` commands, the helper scripts, the permissions, and why a progressive rollout does not fit a flag that carries a number.
- [`adapters-linear`](skills/adapters-linear/) — Use when the repo's `Tracker` is Linear and a tracker operation is needed: which `linear` CLI command serves each port operation, the helper scripts for recurring queries, and the permissions.
- [`adapters-posthog`](skills/adapters-posthog/) — Use when the repo's `Analytics` is PostHog and an analytics operation is needed: which `posthog` CLI command serves each port operation, helper scripts, and permissions.
- [`adapters-sentry`](skills/adapters-sentry/) — Use when the repo's `Error monitoring` is Sentry and an error-monitor operation is needed: the CLI and REST commands that serve each port operation, the helper scripts for recurring queries, and the permissions.
- [`adapters-slack`](skills/adapters-slack/) — Use when a skill needs to read Slack channels or threads, search messages or post one, with the Slack Web API through `curl` and no Slack MCP: the token, the method per operation, and the permissions.
- [`adapters-vocabulary`](skills/adapters-vocabulary/) — Use when a skill or agent names an adapter-specific concept such as the Linear CLI command, the Sentry API endpoint, the Intercom access token, or any adapter-specific key, or when a key it needs is not defined in the adapter vocabulary.
