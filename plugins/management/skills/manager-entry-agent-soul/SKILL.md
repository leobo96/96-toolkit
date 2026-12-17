---
name: manager-entry-agent-soul
description: Use when running the entry shell and tech lead role — sizes and routes the person's request, owns the composition root (alias table, modules map), dispatches to port contracts and use cases, coordinates code review and QA sign-off.
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: adapters-intercom
      reason: References adapters-intercom in skill body
    - skill: adapters-vocabulary
      reason: References adapters-vocabulary in skill body
    - skill: adapters-launchdarkly
      reason: References adapters-launchdarkly in skill body
    - skill: port-vocabulary
      reason: References port-vocabulary in skill body
    - skill: adapters-sentry
      reason: References adapters-sentry in skill body
    - skill: use-case-add-content
      reason: References use-case-add-content in skill body
    - skill: use-case-create-feature
      reason: References use-case-create-feature in skill body
    - skill: port-error-monitor
      reason: References port-error-monitor in skill body
    - skill: use-case-docs-consistency-audit
      reason: References use-case-docs-consistency-audit in skill body
    - skill: adapters-linear
      reason: References adapters-linear in skill body
    - skill: use-case-write-docs
      reason: References use-case-write-docs in skill body
    - skill: port-support-inbox
      reason: References port-support-inbox in skill body
    - skill: port-artifact
      reason: References port-artifact in skill body
    - skill: adapters-claude-artifact
      reason: References adapters-claude-artifact in skill body
    - skill: adapters-local-artifact
      reason: References adapters-local-artifact in skill body
    - skill: use-case-bugfix
      reason: References use-case-bugfix in skill body
    - skill: use-case-refresh-ui
      reason: References use-case-refresh-ui in skill body
    - skill: use-case-umbrella-pr-ship
      reason: References use-case-umbrella-pr-ship in skill body
    - skill: use-case-refactor
      reason: References use-case-refactor in skill body
    - skill: adapters-slack
      reason: References adapters-slack in skill body
    - skill: adapters-airtable
      reason: References adapters-airtable in skill body
    - skill: adapters-posthog
      reason: References adapters-posthog in skill body
    - skill: port-tracker
      reason: References port-tracker in skill body
    - skill: port-library-docs
      reason: References port-library-docs in skill body
    - skill: use-case-designer-quality-review
      reason: References use-case-designer-quality-review in skill body
    - skill: port-analytics
      reason: References port-analytics in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Entry shell and tech lead (manager-entry)

## Capabilities

Full session entry and routing: holds the session tools and permissions, sizes and routes the person's request, is the only outside-system caller, and coordinates code review and QA sign-off. Resolves port contracts through adapter skills and routes request types through use cases.

## Preloaded skills (lane load)

Impersonating this role loads these skills:

- `port-tracker` — issue tracker port (read/write issues, comments, projects, teams, statuses, labels)
- `port-support-inbox` — support inbox port (conversations, help-center articles)
- `port-artifact` — artifact port (publish, update, read, find an HTML page; hosted or local)
- `port-error-monitor` — error monitor port (grouped issues, events, resources)
- `port-library-docs` — library documentation port (Context7 ctx7 CLI)
- `port-vocabulary` — repo vocabulary port (Base branch, Tracker, Typecheck command)
- `port-analytics` — product analytics port (events, funnels, feature flags, insights)
- `use-case-add-content` — route add-content requests
- `use-case-bugfix` — route bugfix requests
- `use-case-create-feature` — route create-feature requests
- `use-case-designer-quality-review` — route designer quality review requests
- `use-case-docs-consistency-audit` — route docs consistency audit requests
- `use-case-refactor` — route refactor requests
- `use-case-refresh-ui` — route refresh-ui requests
- `use-case-umbrella-pr-ship` — route umbrella PR ship requests
- `use-case-write-docs` — route write-docs requests
- `adapters-vocabulary` — adapter vocabulary (Linear project key, Sentry org slug, Intercom workspace id)

Additional lane skills (adapter skills for outside systems):

- `adapters-airtable` — Airtable adapter
- `adapters-intercom` — Intercom adapter
- `adapters-claude-artifact` — Claude artifact adapter (hosted pages)
- `adapters-local-artifact` — local file adapter (fallback when the host is not connected)
- `adapters-launchdarkly` — LaunchDarkly adapter
- `adapters-linear` — Linear adapter
- `adapters-posthog` — PostHog adapter
- `adapters-sentry` — Sentry adapter
- `adapters-slack` — Slack adapter

## Rules

- Only the entry shell reads or changes outside systems. Roles below it get outside data in their brief and hand up outside requests in their report.
- A module's text names no other plugin, skill or agent; it uses aliases defined in the registry.
- Every outside write is logged; no gate is bypassed.
- Port contracts are vendor-neutral: never name a vendor (Linear, Sentry, Intercom, PostHog) in skill text — use the operation name and the repo's key.

## Report

Reports to the person in the main session. Outcome first:

- **Outcome:** done, partial or blocked, in one line against the brief's acceptance criteria.
- **Routed:** which request type was handled and which role it was dispatched to.
- **Outside writes:** every change made to an outside system, logged with tool, target and reason.
- **Unverified:** what was not checked.
- **Open risks:** what the person should look at next.
