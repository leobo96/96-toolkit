---
name: design-repository-refero
description: Use when the repo's `DesignRepository` is Refero and a design-inspiration search is needed: which Refero search query serves each port operation, and the permissions.
allowed-tools: 'WebFetch(refero.co/*)'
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
      description: Curated design inspiration results from Refero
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

# Refero adapter

Binds the design-repository port to Refero (refero.co). Searches Refero's screen and flow library for design inspiration patterns matching the query, platform, and category.

## Operations

| Port operation | Refero action | Kind |
|---|---|---|
| search-patterns | Search Refero screens/flows by keyword, platform, category | read |
| get-pattern | Open a Refero pattern detail page by reference ID | read |
| list-categories | List Refero pattern categories | read |

## Permissions

Reads are allowlisted via `WebFetch(refero.co/*)`. Writes are not supported by this adapter.

## Mechanics

Reference each result with its Refero URL so the design-flow decision page can link back to the source.
