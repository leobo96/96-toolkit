---
name: leo-whats-next
description: Use when asked what is next, where things stand, or for a progress bar ("pb") — alias for the `leo-repo-shared-whats-next` skill; see that skill for full rules, steps and output.
disable-model-invocation: true
allowed-tools: ''
---

# What is next (alias)

This command is an alias for the `leo-repo-shared-whats-next` skill. All rules, guard rails, steps and output are defined there:

- `plugins/leo-repo-shared/skills/leo-repo-shared-whats-next/SKILL.md` — policy, guard rails, steps, output
- `plugins/leo-repo-shared/skills/leo-repo-shared-whats-next/references/` — execution mechanics (whats-next and progress bar)

## Progress bar ("pb")
Asking for a progress bar or "pb" is handled by this same command: it prints a 20-cell bar (█ done, ░ left, percent) plus a `Next:` line, per `plugins/leo-repo-shared/skills/leo-repo-shared-whats-next/references/progress-bar.md`.

Invoke the `leo-repo-shared-whats-next` skill directly rather than this alias when possible.
