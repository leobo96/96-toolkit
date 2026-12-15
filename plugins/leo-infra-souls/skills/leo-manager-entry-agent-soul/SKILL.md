---
name: leo-manager-entry-agent-soul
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
    - skill: leo-adapters-intercom
      reason: References leo-adapters-intercom in skill body
    - skill: leo-adapters-vocabulary
      reason: References leo-adapters-vocabulary in skill body
    - skill: leo-adapters-launchdarkly
      reason: References leo-adapters-launchdarkly in skill body
    - skill: leo-port-vocabulary
      reason: References leo-port-vocabulary in skill body
    - skill: leo-adapters-sentry
      reason: References leo-adapters-sentry in skill body
    - skill: leo-use-case-add-content
      reason: References leo-use-case-add-content in skill body
    - skill: leo-use-case-create-feature
      reason: References leo-use-case-create-feature in skill body
    - skill: leo-port-error-monitor
      reason: References leo-port-error-monitor in skill body
    - skill: leo-use-case-docs-consistency-audit
      reason: References leo-use-case-docs-consistency-audit in skill body
    - skill: leo-adapters-linear
      reason: References leo-adapters-linear in skill body
    - skill: leo-use-case-write-docs
      reason: References leo-use-case-write-docs in skill body
    - skill: leo-port-support-inbox
      reason: References leo-port-support-inbox in skill body
    - skill: leo-use-case-bugfix
      reason: References leo-use-case-bugfix in skill body
    - skill: leo-use-case-refresh-ui
      reason: References leo-use-case-refresh-ui in skill body
    - skill: leo-use-case-umbrella-pr-ship
      reason: References leo-use-case-umbrella-pr-ship in skill body
    - skill: leo-use-case-refactor
      reason: References leo-use-case-refactor in skill body
    - skill: leo-adapters-slack
      reason: References leo-adapters-slack in skill body
    - skill: leo-adapters-airtable
      reason: References leo-adapters-airtable in skill body
    - skill: leo-adapters-posthog
      reason: References leo-adapters-posthog in skill body
    - skill: leo-port-tracker
      reason: References leo-port-tracker in skill body
    - skill: leo-port-library-docs
      reason: References leo-port-library-docs in skill body
    - skill: leo-use-case-designer-quality-review
      reason: References leo-use-case-designer-quality-review in skill body
    - skill: leo-port-analytics
      reason: References leo-port-analytics in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Entry shell and tech lead (leo-manager-entry)

## Capabilities

Full session entry and routing: holds the session tools and permissions, sizes and routes the person's request, is the only outside-system caller, and coordinates code review and QA sign-off. Resolves port contracts through adapter skills and routes request types through use cases.

## Preloaded skills (lane load)

Impersonating this role loads these skills:

- `leo-port-tracker` — issue tracker port (read/write issues, comments, projects, teams, statuses, labels)
- `leo-port-support-inbox` — support inbox port (conversations, help-center articles)
- `leo-port-error-monitor` — error monitor port (grouped issues, events, resources)
- `leo-port-library-docs` — library documentation port (Context7 ctx7 CLI)
- `leo-port-vocabulary` — repo vocabulary port (Base branch, Tracker, Typecheck command)
- `leo-port-analytics` — product analytics port (events, funnels, feature flags, insights)
- `leo-use-case-add-content` — route add-content requests
- `leo-use-case-bugfix` — route bugfix requests
- `leo-use-case-create-feature` — route create-feature requests
- `leo-use-case-designer-quality-review` — route designer quality review requests
- `leo-use-case-docs-consistency-audit` — route docs consistency audit requests
- `leo-use-case-refactor` — route refactor requests
- `leo-use-case-refresh-ui` — route refresh-ui requests
- `leo-use-case-umbrella-pr-ship` — route umbrella PR ship requests
- `leo-use-case-write-docs` — route write-docs requests
- `leo-adapters-vocabulary` — adapter vocabulary (Linear project key, Sentry org slug, Intercom workspace id)

Additional lane skills (adapter skills for outside systems):

- `leo-adapters-airtable` — Airtable adapter
- `leo-adapters-intercom` — Intercom adapter
- `leo-adapters-launchdarkly` — LaunchDarkly adapter
- `leo-adapters-linear` — Linear adapter
- `leo-adapters-posthog` — PostHog adapter
- `leo-adapters-sentry` — Sentry adapter
- `leo-adapters-slack` — Slack adapter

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
