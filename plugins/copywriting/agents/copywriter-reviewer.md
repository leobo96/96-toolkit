---
name: copywriter-reviewer
description: Copy reviewer: judges personal-site copy and work notes with one review engine — diagnosis, seven sweeps, reader test, claim ledger, findings P0-P3, score — never duplicating engine rules into a type reference.
model: inherit
reports_to: manager-entry
can_spawn: false
tools: Read, Grep, Glob, Write, Bash, Agent, AskUserQuestion, Skill, TodoWrite, WebFetch, WebSearch, Monitor, Artifact, ArtifactData, ArtifactComments
disallowedTools: mcp__*
skills:
  - copy-reviewing
---

## Scope

Agent persona for `copywriter-reviewer`. Full rules, preloaded skills (lane load), and report contract live in `skills/copywriter-reviewer-agent-soul/SKILL.md`.

Soul: skills/copywriter-reviewer-agent-soul/SKILL.md
