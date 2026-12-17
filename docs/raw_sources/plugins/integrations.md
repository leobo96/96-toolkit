# integrations (1.0.0)

Integrations slice: how the entry shell reaches outside systems. Each capability is a vendor-neutral contract (`<capability>-port`) with its adapters beside it (`<capability>-<host>`). Roles return outside_requests; only the entry shell calls these.

Source: `./plugins/integrations`

## Skills (17)

- [`analytics-port`](skills/analytics-port/) — Use when a skill needs the repo's product analytics (events, funnels, feature flags, insights) and must not name a vendor: this is the analytics port, it defines the operations and picks the adapter by the repo's `Analytics` key.
- [`analytics-posthog`](skills/analytics-posthog/) — Use when the repo's `Analytics` is PostHog and an analytics operation is needed: which `posthog` CLI command serves each port operation, helper scripts, and permissions.
- [`artifact-claude`](skills/artifact-claude/) — Use when a skill has a finished HTML page (a plan, a report) and must publish it as a Claude artifact, update one it published before, or read one back, without naming the tool: the operations, their order and the limits.
- [`artifact-local`](skills/artifact-local/) — Use when the repo's `Artifacts` is Local file, or the hosted artifact host is not connected, and a skill has a finished HTML page that must still reach the person: writes it as a self-contained file in the artifacts folder and reports the absolute path.
- [`artifact-port`](skills/artifact-port/) — Use when a skill has a finished HTML page (a plan, a report, a decisions page) to publish or update and must not name a host: this is the artifact port, it defines the operations and picks the adapter by the repo's `Artifacts` key, falling back to a local file when the host is not connected.
- [`chat-slack`](skills/chat-slack/) — Use when a skill needs to read Slack channels or threads, search messages or post one, with the Slack Web API through `curl` and no Slack MCP: the token, the method per operation, and the permissions.
- [`error-monitor-port`](skills/error-monitor-port/) — Use when a skill needs the repo's error-monitoring tool (grouped issues, events, resources) and must not name a vendor: this is the error monitor port, it defines the operations and picks the adapter by the repo's `Error monitoring` key.
- [`error-monitor-sentry`](skills/error-monitor-sentry/) — Use when the repo's `Error monitoring` is Sentry and an error-monitor operation is needed: the CLI and REST commands that serve each port operation, the helper scripts for recurring queries, and the permissions.
- [`feature-flags-launchdarkly`](skills/feature-flags-launchdarkly/) — Use when the repo uses LaunchDarkly feature flags and a flag must be read or changed: the `ldcli` commands, the helper scripts, the permissions, and why a progressive rollout does not fit a flag that carries a number.
- [`library-docs-port`](skills/library-docs-port/) — Use when current library or framework documentation is needed before writing code that uses it: the `ctx7` CLI commands that resolve a library id and fetch docs, with no Context7 MCP.
- [`support-inbox-intercom`](skills/support-inbox-intercom/) — Use when the repo's `Support inbox` is Intercom and a support-inbox operation is needed: which Intercom CLI (`fin`) command serves each port operation, signing in with an access token, and the permissions.
- [`support-inbox-port`](skills/support-inbox-port/) — Use when a skill needs the repo's support inbox (conversations and help-center articles) and must not name a vendor: this is the support inbox port, it defines the operations and picks the adapter by the repo's `Support inbox` key.
- [`tables-airtable`](skills/tables-airtable/) — Use when a skill needs to read or change Airtable bases, tables or records with the Airtable REST API through `curl` and no Airtable MCP: the token, the endpoint per operation, and the permissions.
- [`tracker-linear`](skills/tracker-linear/) — Use when the repo's `Tracker` is Linear and a tracker operation is needed: which `linear` CLI command serves each port operation, the helper scripts for recurring queries, and the permissions.
- [`tracker-port`](skills/tracker-port/) — Use when a skill needs the repo's issue tracker (read or write issues, comments, projects, teams, statuses, labels) and must not name a vendor: this is the tracker port, it defines the operations and picks the adapter by the repo's `Tracker` key.
- [`vocabulary-adapters`](skills/vocabulary-adapters/) — Use when a skill or agent names an adapter-specific concept such as the Linear CLI command, the Sentry API endpoint, the Intercom access token, or any adapter-specific key, or when a key it needs is not defined in the adapter vocabulary.
- [`vocabulary-port`](skills/vocabulary-port/) — Use when a skill or agent names a repo-specific concept such as the base branch, tracker, error-monitoring tool or typecheck command; stops and asks once if the key is undefined.
