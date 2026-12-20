---
name: design-repository-mobbin
description: Use when the repo's `DesignRepository` is Mobbin and a design-inspiration search is needed: which Mobbin search query serves each port operation, and the permissions.
allowed-tools: 'WebFetch(mobbin.com/*)'
user-invocable: false
capabilities:
  inputs:
    - name: query
      type: string
      required: true
      description: The search query
    - name: platform
      type: string
      required: false
      description: Target platform (ios, android, web)
    - name: category
      type: string
      required: false
      description: Pattern category
  outputs:
    - name: results
      type: string
      description: Curated design inspiration results from Mobbin
  preconditions:
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

# Mobbin adapter

Binds the design-repository port to Mobbin (mobbin.com). Searches Mobbin's mobile app design library for inspiration patterns matching the query, platform, and category.

## Operations

| Port operation | Mobbin action | Kind |
|---|---|---|
| search-patterns | Search Mobbin screens by keyword, platform, category | read |
| get-pattern | Open a Mobbin screen detail page by reference ID | read |
| list-categories | List Mobbin pattern categories | read |

## Permissions

Reads are allowlisted via `WebFetch(mobbin.com/*)`. Writes are not supported by this adapter.

## Mechanics

Reference each result with its Mobbin URL so the design-flow decision page can link back to the source.
