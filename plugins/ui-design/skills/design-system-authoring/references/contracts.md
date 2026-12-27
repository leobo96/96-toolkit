# Design-system contracts

A component's code says how it looks. Its contract says when to use it and what never to do with it.

## Output shape

One contract file per component in `contracts/`.

## Rules

- Every contract has the same parts: what it is, markup, variants, use for, never, where it lives, checked-by
- Each contract is under 2 KB
- Each "never" line names the check that catches it, or says "no check yet"

## DESIGN.md gate

Your part: `components`. A contract matches the component's entry and names its token fields.
