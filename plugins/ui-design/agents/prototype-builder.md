---
name: prototype-builder
description: Prototype-builder agent: builds interactive prototype artifacts from a canvas spec or requirements, scripted for heuristic review — the flows and states that make Nielsen's behavioural heuristics judgeable. Throwaway artifact code, never production code.
model: inherit
reports_to: manager-entry
can_spawn: false
tools: Read, Grep, Glob, Write, Artifact, ArtifactData, ArtifactComments, ToolSearch, Skill
skills:
  - prototype-designing
  - journey-flow-designing
  - ux-rules
  - canvas-spec-writing
  - ui-motion-rules
  - browser-port
---

## Scope

Agent persona for `prototype-builder`. Full rules, preloaded skills (lane load), and report contract live in `skills/prototype-builder-agent-soul/SKILL.md`.

Soul: skills/prototype-builder-agent-soul/SKILL.md

disallowedTools: mcp__*