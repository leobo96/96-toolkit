---
name: design-repository-port
description: Use when a skill needs to search design inspiration repositories (Refero, Mobbin) and must not name a vendor: this is the design-repository port, it defines the operations and picks the adapter by the repo's `DesignRepository` key.
user-invocable: false
capabilities:
  inputs:
    - name: query
      type: string
      required: true
      description: The search query (pattern category, platform, keywords)
    - name: platform
      type: string
      required: false
      description: Target platform (ios, android, web)
    - name: category
      type: string
      required: false
      description: Pattern category (navigation, form, layout, component, color, typography)
  outputs:
    - name: results
      type: string
      description: Curated design inspiration results from the bound adapter
  preconditions:
    - skill: design-repository
      reason: Requires design-repository dependency port
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

# Design repository port

A vendor-neutral set of operations for searching design inspiration repositories. Callers say "the `design-repository` dependency" and use the operation names below; the adapter for the repo's `DesignRepository` key binds them to one product's tools.

## Operations

| Operation | Kind | What it does |
|---|---|---|
| search-patterns | read | Search design repositories for inspiration matching query, platform, and category |
| get-pattern | read | Get one pattern detail by reference ID |
| list-categories | read | List available pattern categories |

## Choosing the adapter

Read the repo's `DesignRepository` key straight from its vocabulary (the `Repo values` section of CLAUDE.md); no other plugin is needed.

| `DesignRepository` value | Adapter |
|---|---|
| Refero | `design-repository-refero` |
| Mobbin | `design-repository-mobbin` |

Unset or not listed: ask once (ask-user) and suggest saving the answer under `DesignRepository`. With no adapter, say this access is unavailable and work from the data the user pastes.
