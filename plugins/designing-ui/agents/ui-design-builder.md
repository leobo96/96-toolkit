---
name: ui-design-builder
description: UI designer builder — lean agent: canvas specs, UI motion, prototypes, journeys, UX rules, copy. Delegates to tool adapter (claude-code, open-code).
model: inherit
reports_to: manager-entry
can_spawn: false
tools: Read, Grep, Glob, Write, Artifact, ArtifactData, ArtifactComments, ToolSearch, Skill
skills:
  - ui-design-builder-agent-soul
  - browser-port
---

## Scope

Agent persona for `ui-design-builder`. Full rules, preloaded skills (lane load), and report contract live in `skills/ui-design-builder-agent-soul/SKILL.md`.

Soul: skills/ui-design-builder-agent-soul/SKILL.md

disallowedTools: mcp__*