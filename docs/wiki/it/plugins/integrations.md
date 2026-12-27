# integrations

## integrations

# integrations (1.0.0)

Integrations slice: how the entry shell reaches outside systems. Each capability is a vendor-neutral contract (tracker-port, error-monitor-port, support-inbox-port, analytics-port, artifact-port, library-docs-port, vocabulary-port) with its adapters beside it (linear-tracker, sentry-monitoring, intercom-support, posthog-analytics, artifact-claude-generating, artifact-local-serving, launchdarkly-flags, airtable-tables, slack-chatting). Roles return outside_requests; only the entry shell calls these.

Source: `./plugins/integrations`

## Skills (24)

- [`adapters-vocabulary`](skills/adapters-vocabulary.md) — Use when a skill or agent names an adapter-specific concept such as the Linear CLI command, the Sentry API endpoint, the Intercom access token, or any adapter-specific key, or when a key it needs is not defined in the adapter vocabulary.
- [`airtable-tables`](skills/airtable-tables.md) — Use when a skill needs to read or change Airtable bases, tables or records with the Airtable REST API through `curl` and no Airtable MCP: the token, the endpoint per operation, and the permissions.
- [`analytics-port`](skills/analytics-port.md) — Use when a skill needs the repo's product analytics (events, funnels, feature flags, insights) and must not name a vendor: this is the analytics port, it defines the operations and picks the adapter by the repo's `Analytics` key.
- [`artifact-claude-generating`](skills/artifact-claude-generating.md) — Use when a skill has a finished HTML page (a plan, a report) and must publish it as a Claude artifact, update one it published before, or read one back, without naming the tool: the operations, their order and the limits.
- [`artifact-local-serving`](skills/artifact-local-serving.md) — Use when the repo's `Artifacts` is Local file, or the hosted artifact host is not connected, and a skill has a finished HTML page (a plan, a report, a decisions page) that must still reach the person: writes it as a self-contained file in the artifacts folder and reports the absolute path.
- [`artifact-port`](skills/artifact-port.md) — Use when a skill has a finished HTML page (a plan, a report, a decisions page) to publish or update and must not name a host: this is the artifact port, it defines the operations and picks the adapter by the repo's `Artifacts` key, falling back to a local file when the host is not connected.
- [`browser-port`](skills/browser-port.md) — Use when a skill needs to drive a browser (navigate, screenshot, inspect page state) and must not name a vendor: this is the browser port, it defines the operations and picks the adapter by the repo's `Browser` key.
- [`chrome-browsing-claude`](skills/chrome-browsing-claude.md) — Use when the repo's `Browser` is claude-in-chrome and a browser operation is needed: which `mcp__claude-in-chrome__*` tool serves each port operation, the permissions, and the consent boundary.
- [`design-repository-port`](skills/design-repository-port.md) — Use when any design work is about to start (slides, website, prototype, canvas frames, app UI) or a skill searches design references: the gate 'no design before references from Mobbin and Refero', the port operations and the adapters.
- [`error-monitor-port`](skills/error-monitor-port.md) — Use when a skill needs the repo's error-monitoring tool (grouped issues, events, resources) and must not name a vendor: this is the error monitor port, it defines the operations and picks the adapter by the repo's `Error monitoring` key.
- [`intercom-support`](skills/intercom-support.md) — Use when the repo's `Support inbox` is Intercom and a support-inbox operation is needed: which Intercom CLI (`fin`) command serves each port operation, signing in with an access token, and the permissions.
- [`launchdarkly-flags`](skills/launchdarkly-flags.md) — Use when the repo uses LaunchDarkly feature flags and a flag must be read or changed: the `ldcli` commands, the helper scripts, the permissions, and why a progressive rollout does not fit a flag that carries a number.
- [`library-docs-port`](skills/library-docs-port.md) — Use when current library or framework documentation is needed before writing code that uses it: the `ctx7` CLI commands that resolve a library id and fetch docs, with no Context7 MCP.
- [`linear-tracker`](skills/linear-tracker.md) — Use when the repo's `Tracker` is Linear and a tracker operation is needed: which `linear` CLI command serves each port operation, the helper scripts for recurring queries, and the permissions.
- [`mobbin-design-repo`](skills/mobbin-design-repo.md) — Use when design references are searched in Mobbin: which Mobbin MCP tool serves each port operation, the setup and the permissions.
- [`opendesign-artifact`](skills/opendesign-artifact.md) — Use when the repo's `Artifacts` is OpenDesign and a skill has a finished HTML page (a prototype, a plan) to create as an OpenDesign project, update, or read back, without naming the tool: the operations, their order and the limits.
- [`os-neo-browser`](skills/os-neo-browser.md) — Use when the repo's `Browser` is os-neo-browser and a browser operation is needed: which BrowserOS neo MCP `run` tool call serves each port operation, the endpoint, and the consent boundary.
- [`posthog-analytics`](skills/posthog-analytics.md) — Use when the repo's `Analytics` is PostHog and an analytics operation is needed: which `hog` CLI command serves each port operation, and the permissions.
- [`refero-design-repo`](skills/refero-design-repo.md) — Use when design references are searched in Refero: which Refero MCP tool serves each port operation, the setup and the permissions.
- [`sentry-monitoring`](skills/sentry-monitoring.md) — Use when the repo's `Error monitoring` is Sentry and an error-monitor operation is needed: the CLI and REST commands that serve each port operation, the helper scripts for recurring queries, and the permissions.
- [`slack-chatting`](skills/slack-chatting.md) — Use when a skill needs to read Slack channels or threads, search messages or post one, with the Slack Web API through `curl` and no Slack MCP: the token, the method per operation, and the permissions.
- [`support-inbox-port`](skills/support-inbox-port.md) — Use when a skill needs the repo's support inbox (conversations and help-center articles) and must not name a vendor: this is the support inbox port, it defines the operations and picks the adapter by the repo's `Support inbox` key.
- [`tracker-port`](skills/tracker-port.md) — Use when a skill needs the repo's issue tracker (read or write issues, comments, projects, teams, statuses, labels) and must not name a vendor: this is the tracker port, it defines the operations and picks the adapter by the repo's `Tracker` key.
- [`vocabulary-port`](skills/vocabulary-port.md) — Use when a skill or agent names a repo-specific concept such as the base branch, tracker, error-monitoring tool or typecheck command; stops and asks once if the key is undefined.


---

## Plugin: `integrations`

**24 skill(s):**

- [`adapters-vocabulary`](skills/adapters-vocabulary.md)
- [`airtable-tables`](skills/airtable-tables.md)
- [`analytics-port`](skills/analytics-port.md)
- [`artifact-claude-generating`](skills/artifact-claude-generating.md)
- [`artifact-local-serving`](skills/artifact-local-serving.md)
- [`artifact-port`](skills/artifact-port.md)
- [`browser-port`](skills/browser-port.md)
- [`chrome-browsing-claude`](skills/chrome-browsing-claude.md)
- [`design-repository-port`](skills/design-repository-port.md)
- [`error-monitor-port`](skills/error-monitor-port.md)
- [`intercom-support`](skills/intercom-support.md)
- [`launchdarkly-flags`](skills/launchdarkly-flags.md)
- [`library-docs-port`](skills/library-docs-port.md)
- [`linear-tracker`](skills/linear-tracker.md)
- [`mobbin-design-repo`](skills/mobbin-design-repo.md)
- [`opendesign-artifact`](skills/opendesign-artifact.md)
- [`os-neo-browser`](skills/os-neo-browser.md)
- [`posthog-analytics`](skills/posthog-analytics.md)
- [`refero-design-repo`](skills/refero-design-repo.md)
- [`sentry-monitoring`](skills/sentry-monitoring.md)
- [`slack-chatting`](skills/slack-chatting.md)
- [`support-inbox-port`](skills/support-inbox-port.md)
- [`tracker-port`](skills/tracker-port.md)
- [`vocabulary-port`](skills/vocabulary-port.md)
