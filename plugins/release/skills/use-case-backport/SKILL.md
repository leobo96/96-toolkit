---
name: use-case-backport
description: "Use when asked to back-port a merged change into the integration branch through a temp worktree. Command alias: the rules live in the platform skills `releases-releasing`; follow them."
user-invocable: false
user-invocable: false
argument-hint: "[PR number or branch]"
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-backport.yml` (from this skill's folder) in `depends_on` order. These rules govern its steps and win on a conflict; a step naming this skill, or an alias of it, means these rules, so do not load it again.

Command alias. Read and follow the platform skills: releases-releasing. Ask the person through AskUserQuestion before any step that merges, pushes to a shared branch or deletes.
