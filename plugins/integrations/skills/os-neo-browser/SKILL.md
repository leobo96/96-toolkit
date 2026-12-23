---
name: os-neo-browser
description: "Use when the repo's `Browser` is os-neo-browser and a browser operation is needed: which BrowserOS neo MCP `run` tool call serves each port operation, the endpoint, and the consent boundary."
allowed-tools: ''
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

# BrowserOS neo adapter

Binds the browser port to the BrowserOS neo MCP server, a Streamable HTTP endpoint running on the user's machine at `http://127.0.0.1:9210/mcp` (port may differ — check the neo app's **Connected agents** sidebar). The server exposes one tool, `run`, which executes Playwright scripts and browser methods such as `neo.listWindows()`.

## Operations

| Port operation | neo `run` call | Kind |
|---|---|---|
| navigate | `run` with a Playwright script opening the URL | read |
| page-info | `run` returning URL, title, viewport | read |
| screenshot | `run` capturing a screenshot | read |
| click | `run` clicking an element by selector | write |
| type | `run` typing into a focused field | write |
| press-key | `run` pressing a key or chord | write |
| scroll | `run` scrolling the page | write |

## Endpoint

`http://127.0.0.1:9210/mcp` — Streamable HTTP transport. Confirm the port in the neo app's MCP settings before connecting.

## Permissions

Reads (navigate, page-info, screenshot) are allowlisted. Writes (click, type, press-key, scroll) mutate browser state and always prompt; never pre-approve them.

Never attach to the user's real signed-in profile for a test unless asked.
