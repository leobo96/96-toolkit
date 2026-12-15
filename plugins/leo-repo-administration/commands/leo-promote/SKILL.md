---
name: leo-promote
description: Use when opening or updating a promotion draft PR between long-lived branches — alias for the `leo-agentic-platform-promote` skill; see that skill for full rules, steps and output.
argument-hint: '[integration | merged]   (default: base to release)'
disable-model-invocation: true
allowed-tools: ''
---

# Promotion PR (alias)

This command is an alias for the `leo-agentic-platform-promote` skill. All rules, steps and output are defined there:

- `plugins/leo-agentic-platform/skills/leo-agentic-platform-promote/SKILL.md` — policy, guard rails, steps, output
- `plugins/leo-agentic-platform/skills/leo-agentic-platform-promote/references/` — execution mechanics

Invoke the `leo-agentic-platform-promote` skill directly rather than this alias when possible.
