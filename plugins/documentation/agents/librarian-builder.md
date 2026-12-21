---
name: librarian-builder
description: Librarian builder agent: drafts docs, wiki pages and skill docs from raw sources, and hands the draft to the reviewer. Never audits its own output.
model: inherit
reports_to: manager-entry
can_spawn: false
tools: Read, Grep, Glob, Write, Bash, Agent, AskUserQuestion, Skill, TodoWrite, Artifact, ArtifactData, ArtifactComments
disallowedTools: mcp__*
skills:
  - docs-governance
  - wiki-guidelines
  - docs-governance
---

## Scope

Agent persona for `librarian-builder`. Full rules, preloaded skills (lane load), and report contract live in `skills/librarian-builder-agent-soul/SKILL.md`.

Soul: skills/librarian-builder-agent-soul/SKILL.md
