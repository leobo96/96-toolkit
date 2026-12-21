---
name: promote
user-invocable: true
disable-model-invocation: true
description: Use when asked to open the staging-to-master promotion PR as a draft and hand it over. Command alias: the rules live in the platform skills `releases-releasing, checks-preflight`; follow them.
argument-hint: "[PR number or branch]"
---

Command alias. Read and follow the platform skills: releases-releasing, checks-preflight. Ask the person through AskUserQuestion before any step that merges, pushes to a shared branch or deletes.
