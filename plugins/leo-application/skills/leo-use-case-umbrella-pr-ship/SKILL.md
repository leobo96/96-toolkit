---
name: leo-use-case-umbrella-pr-ship
description: Use when the person asks to implement work under one umbrella PR, merge sub-PRs autonomously, or ship to staging; request type = umbrella PR ship.
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
    - name: pr_number
      type: string
      required: false
      description: PR number or empty to infer from current branch
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: leo-agentic-platform
      reason: References leo-agentic-platform in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Request type: umbrella PR ship

An umbrella PR ship request coordinates multiple sub-PRs under one umbrella, merges them autonomously, and ships to staging — the shipping strategy decision, not the platform release itself.

## When to use

- "implement, do 1 umbrella pr and merge sub pr autonomously".
- "one umbrella pr".
- "ship your changes. Pr to staging".

## Sizing

- **Tier S** — one sub-PR, no umbrella needed.
- **Tier M** — 2-5 sub-PRs under one umbrella branch.
- **Tier L** — many sub-PRs, cross-module, with PR split and landing plan; plan first.

## Routing

The entry shell sizes and decides the umbrella strategy. Implementation sub-PRs route to product (leo-eng) for coding; the umbrella PR creation, merge, and ship-to-staging route to `leo-agentic-platform` (ship/promote). QA/security remain outside product — the entry shell decides if they are needed before ship.

## Consent boundary

This skill creates branches and PRs; it does not merge to main or deploy to prod without consent. Ask before merging to main or pushing to a protected branch.

## Report, in this order

1. Status line first: `DONE`, `DONE_WITH_CONCERNS`, `BLOCKED` or `NEEDS_CONTEXT`, one line of why when not `DONE`, opening with the tier line.
2. Umbrella branch and sub-PR plan.
3. Sub-PRs routed to product (implementation) vs platform (ship).
4. Whether QA/sign-off is needed (flagged for the entry shell).
5. Anything unverified or risky.
