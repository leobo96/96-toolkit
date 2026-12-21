---
name: hotfix
user-invocable: true
disable-model-invocation: true
description: Use when asked to branch from the base branch, fix, and merge a hotfix. Command alias: the rules live in the platform skills `releases-releasing, checks-preflight`; follow them.
argument-hint: "[PR number or branch]"
---

Command alias. Read and follow the platform skills: releases-releasing, checks-preflight. Ask the person through AskUserQuestion before any step that merges, pushes to a shared branch or deletes.
