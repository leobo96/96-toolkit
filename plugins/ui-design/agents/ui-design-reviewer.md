---
name: ui-design-reviewer
description: UI design reviewer — lean agent: adversarial critique, scoring, design-system completeness, CMP-01 to CMP-04, triage routing-doing. Delegates to tool adapter (claude-code, open-code).
model: inherit
reports_to: manager-entry
can_spawn: false
tools: Read, Grep, Glob, Write, Artifact, ArtifactData, ArtifactComments, ToolSearch
skills:
  - ui-design-reviewer-agent-soul
  - reviewing-critique-ui
  - harness-designing
  - checks-components-designing
  - triage-designing
  - spec-canvas
  - designing-prototype
  - designing-journey-flow
  - ux-rules
  - ui-motion-rules
  - ui-copy-rules
disallowedTools: mcp__*
---
---

## Scope

Agent persona for `ui-design-reviewer`. Full rules, preloaded skills (lane load), and report contract live in `skills/ui-design-reviewer-agent-soul/SKILL.md`.

Soul: skills/ui-design-reviewer-agent-soul/SKILL.md
