---
name: leo-repo-ui-design-design-system-contracts
description: Use when writing per-component contracts — what it is, markup, variants, use for, never, where it lives, checked-by.
user-invocable: false
---
# Design-system contracts

A component's code says how it looks. Its contract says when to use it and what never to do with it.

## Output shape

One contract file per component in `contracts/`.

## Rules

- Every contract has the same parts: what it is, markup, variants, use for, never, where it lives, checked-by
- Each contract is under 2 KB
- Each "never" line names the check that catches it, or says "no check yet"
