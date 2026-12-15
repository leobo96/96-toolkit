---
name: leo-ui-design-builder
description: UI designer builder — lean agent: canvas specs, UI motion, prototypes, journeys, UX rules, copy. Delegates to tool adapter (claude-code, open-code).
model: inherit
reports_to: leo-manager-entry
can_spawn: false
tools: Read, Grep, Glob, Write, Artifact, ArtifactData, ArtifactComments, ToolSearch, mcp__claude-in-chrome__*
skills:
  - leo-ui-design-builder-soul
---

## Scope

Agent persona for `leo-ui-design-builder`. Full rules, preloaded skills (lane load), and report contract live in `skills/leo-ui-design-builder-soul/SKILL.md`.

Soul: skills/leo-ui-design-builder-soul/SKILL.md
