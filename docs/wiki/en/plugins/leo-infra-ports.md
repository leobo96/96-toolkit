# leo-infra-ports

## leo-infra-ports

# leo-infra-ports (0.1.0)

Port contracts for outside systems: tracker, support-inbox, error-monitor, library-docs, vocabulary, analytics. Defines vendor-neutral operations; the entry shell resolves each port through an adapter skill.

Source: `./plugins/leo-infra-ports`

## Skills (6)

- [`leo-port-analytics`](skills/leo-port-analytics/) — Use when a skill needs the repo's product analytics (events, funnels, feature flags, insights) and must not name a vendor: this is the analytics port, it defines the operations and picks the adapter by the repo's `Analytics` key.
- [`leo-port-error-monitor`](skills/leo-port-error-monitor/) — Use when a skill needs the repo's error-monitoring tool (grouped issues, events, resources) and must not name a vendor: this is the error monitor port, it defines the operations and picks the adapter by the repo's `Error monitoring` key.
- [`leo-port-library-docs`](skills/leo-port-library-docs/) — Use when current library or framework documentation is needed before writing code that uses it: the `ctx7` CLI commands that resolve a library id and fetch docs, with no Context7 MCP.
- [`leo-port-support-inbox`](skills/leo-port-support-inbox/) — Use when a skill needs the repo's support inbox (conversations and help-center articles) and must not name a vendor: this is the support inbox port, it defines the operations and picks the adapter by the repo's `Support inbox` key.
- [`leo-port-tracker`](skills/leo-port-tracker/) — Use when a skill needs the repo's issue tracker (read or write issues, comments, projects, teams, statuses, labels) and must not name a vendor: this is the tracker port, it defines the operations and picks the adapter by the repo's `Tracker` key.
- [`leo-port-vocabulary`](skills/leo-port-vocabulary/) — Use when a skill or agent names a repo-specific concept such as the base branch, tracker, error-monitoring tool or typecheck command; stops and asks once if the key is undefined.


---

## Plugin: `leo-infra-ports`

**6 skill(s):**

- [`leo-port-analytics`](skills/leo-port-analytics.md)
- [`leo-port-error-monitor`](skills/leo-port-error-monitor.md)
- [`leo-port-library-docs`](skills/leo-port-library-docs.md)
- [`leo-port-support-inbox`](skills/leo-port-support-inbox.md)
- [`leo-port-tracker`](skills/leo-port-tracker.md)
- [`leo-port-vocabulary`](skills/leo-port-vocabulary.md)
