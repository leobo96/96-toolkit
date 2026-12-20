---
name: browser-claude-in-chrome
description: Use when the repo's `Browser` is claude-in-chrome and a browser operation is needed: which `mcp__claude-in-chrome__*` tool serves each port operation, the permissions, and the consent boundary.
allowed-tools: 'mcp__claude-in-chrome__*'
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: browser-port
      reason: Requires browser port dependency
  effects:
    - asks_user: true
      writes_outside: true
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

# Claude-in-Chrome adapter

Binds the browser port to the `claude-in-chrome` MCP tools (`mcp__claude-in-chrome__*`). These tools drive a real Chrome browser with the user's signed-in profile.

## Operations

| Port operation | MCP tool | Kind |
|---|---|---|
| navigate | `mcp__claude-in-chrome__*` | read |
| page-info | `mcp__claude-in-chrome__*` | read |
| screenshot | `mcp__claude-in-chrome__*` | read |
| click | `mcp__claude-in-chrome__*` | write |
| type | `mcp__claude-in-chrome__*` | write |
| press-key | `mcp__claude-in-chrome__*` | write |
| scroll | `mcp__claude-in-chrome__*` | write |

## Permissions

Reads (navigate, page-info, screenshot) are allowlisted. Writes (click, type, press-key, scroll) mutate browser state and always prompt; never pre-approve them.

Never attach to the user's real signed-in profile for a test unless asked.
