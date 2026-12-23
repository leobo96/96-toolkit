---
name: refero-design-repo
description: "Use when design references are searched in Refero: which Refero MCP tool serves each port operation, the setup and the permissions."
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

Binds the design-repository port to the official Refero MCP server.

## Setup

The person runs this once, then signs in through the browser window the first
call opens (a paid Refero plan is required):

```bash
claude mcp add --scope user --transport http refero https://api.refero.design/mcp
```

Add it with this command, under this exact name: a plugin install names the
tools differently and the entry shell's allow list would not match.

The tools are deferred: load them with the tool search before calling them.

## Operations

| Port operation | Refero MCP tool | Kind |
|---|---|---|
| search-patterns | `refero_search_sites`, `refero_search_websites` (marketing sites), `refero_search_sections` (heroes, footers and other page sections), `refero_search_apps`, `refero_search_screens`, `refero_search_flows`, `refero_search_styles` | read |
| get-pattern | `refero_get_screen`, `refero_get_screen_image`, `refero_get_similar_screens`, `refero_get_flow`, `refero_get_style`, `refero_get_section`, `refero_get_section_image`, `refero_get_similar_sections` | read |
| list-categories | none: search by plain words instead | read |

## Permissions

Reads only.

## Mechanics

Reference each result by the link or id Refero returns with it.
