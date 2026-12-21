---
name: ship
user-invocable: true
disable-model-invocation: true
description: Use when asked to open the PR if needed, gate the merge, merge to the base branch. Command alias: the rules live in the platform skills `merge-gating, pr-hygiene-gating, releases-releasing`; follow them.
argument-hint: "[PR number or branch]"
---

Command alias. Read and follow the platform skills: merge-gating, pr-hygiene-gating, releases-releasing. Ask the person through AskUserQuestion before any step that merges, pushes to a shared branch or deletes.
