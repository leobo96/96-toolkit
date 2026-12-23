---
name: mobbin-design-repo
description: "Use when design references are searched in Mobbin: which Mobbin MCP tool serves each port operation, the setup and the permissions."
allowed-tools: ''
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

Binds the design-repository port to the official Mobbin MCP server.

## Setup

The person runs this once, then signs in through the browser window (a paid
Mobbin plan is required):

```bash
claude mcp add mobbin --scope user --transport http https://api.mobbin.com/mcp
```

A Mobbin connector added in the account's connector settings works too: the
entry shell allows the read tools under both names. Any other server name, or a
plugin install, does not match.

The tools are deferred: load them with the tool search before calling them.

## Operations

| Port operation | Mobbin MCP tool | Kind |
|---|---|---|
| search-patterns | `search_screens` (app screens), `search_flows` (journeys), `search_sections` (website sections) | read |
| get-pattern | the `mobbin_url` and image each search result carries | read |
| list-categories | none: search by plain words instead | read |

A deep `search_screens` call costs AI credits: use it only when the normal search
comes back thin.

## Permissions

Reads only. Its write tools (collections, saves, comments) are not granted.

## Mechanics

Reference each result by its `mobbin_url`.
