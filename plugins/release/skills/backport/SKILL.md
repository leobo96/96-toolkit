---
name: backport
user-invocable: true
disable-model-invocation: true
description: Use when asked to cherry-pick a merged PR onto the integration branch through a temp worktree. Command alias: the rules live in the platform skills `releases-releasing`; follow them.
argument-hint: "[PR number or branch]"
---

Command alias. Read and follow the platform skills: releases-releasing. Ask the person through AskUserQuestion before any step that merges, pushes to a shared branch or deletes.
