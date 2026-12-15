---
name: leo-design-system-agents-md
description: Use when writing AGENTS.md — the ordered read list for AI coding tools: rules, decision map, then relevant contracts.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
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

# AGENTS.md

Every AI coding tool starts at `AGENTS.md` in the repository root. Read order: rules → decision map → relevant contracts.

## Output shape

AGENTS.md lists what to read, in order: rules, decision map, then relevant contracts.

## Rules

- The AI reads only what the screen needs
- Each contract is under 2 KB
- Read order: rules → decision map → relevant contracts
