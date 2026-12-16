---
name: leo-port-analytics
description: Use when a skill needs the repo's product analytics (events, funnels, feature flags, insights) and must not name a vendor: this is the analytics port, it defines the operations and picks the adapter by the repo's `Analytics` key.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: analytics
      reason: Requires analytics dependency port
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Analytics port

A vendor-neutral set of operations on the repo's product analytics platform. Callers say "the `analytics` dependency" and use the operation names below; the adapter for the repo's `Analytics` key binds them to one product's tools.

## Operations

| Operation | Kind | What it does |
|---|---|---|
| search-events | read | analytics events matching a query |
| list-insights | read | saved insight reports |
| get-insight | read | one insight report with its data |
| list-feature-flags | read | feature flags and their state |
| get-feature-flag | read | one feature flag with targeting rules |
| capture-event | write | send an analytics event |
| set-feature-flag | write | create or update a feature flag |

Writes change state in the outside tool and always prompt; never pre-approve them.

## Choosing the adapter

Read the repo's `Analytics` key straight from its vocabulary (the `Repo values` section of CLAUDE.md); no other plugin is needed.

| `Analytics` value | Adapter |
|---|---|
| PostHog | risolto dal registry (the registry table at the plugin root, `registry.md`) |

Unset or not listed: ask once (ask-user) and suggest saving the answer under `Analytics`. With no adapter, say this access is unavailable and work from the data the user pastes.
