# ports (0.1.0)

Port contracts for outside systems: tracker, support-inbox, error-monitor, library-docs, vocabulary, analytics. Defines vendor-neutral operations; the entry shell resolves each port through an adapter skill.

Source: `./plugins/ports`

## Skills (6)

- [`port-analytics`](skills/port-analytics/) — Use when a skill needs the repo's product analytics (events, funnels, feature flags, insights) and must not name a vendor: this is the analytics port, it defines the operations and picks the adapter by the repo's `Analytics` key.
- [`port-error-monitor`](skills/port-error-monitor/) — Use when a skill needs the repo's error-monitoring tool (grouped issues, events, resources) and must not name a vendor: this is the error monitor port, it defines the operations and picks the adapter by the repo's `Error monitoring` key.
- [`port-library-docs`](skills/port-library-docs/) — Use when current library or framework documentation is needed before writing code that uses it: the `ctx7` CLI commands that resolve a library id and fetch docs, with no Context7 MCP.
- [`port-artifact`](skills/port-artifact/) — Use when a skill has a finished HTML page (a plan, a report, a decisions page) to publish or update and must not name a host: this is the artifact port, it defines the operations and picks the adapter by the repo's `Artifacts` key, falling back to a local file when the host is not connected.
- [`port-support-inbox`](skills/port-support-inbox/) — Use when a skill needs the repo's support inbox (conversations and help-center articles) and must not name a vendor: this is the support inbox port, it defines the operations and picks the adapter by the repo's `Support inbox` key.
- [`port-tracker`](skills/port-tracker/) — Use when a skill needs the repo's issue tracker (read or write issues, comments, projects, teams, statuses, labels) and must not name a vendor: this is the tracker port, it defines the operations and picks the adapter by the repo's `Tracker` key.
- [`port-vocabulary`](skills/port-vocabulary/) — Use when a skill or agent names a repo-specific concept such as the base branch, tracker, error-monitoring tool or typecheck command; stops and asks once if the key is undefined.
