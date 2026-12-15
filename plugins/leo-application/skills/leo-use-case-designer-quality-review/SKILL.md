---
name: leo-use-case-designer-quality-review
description: Use when the person asks for a designer review pass, to style a surface with designer skills, or to remove AI slop from a visual output; request type = designer quality review.
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: leo-ui-designer-reviewer
      reason: References leo-ui-designer-reviewer in skill body
    - skill: leo-ui-designer
      reason: References leo-ui-designer in skill body
    - skill: leo-agentic-manager-product
      reason: References leo-agentic-manager-product in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Request type: designer quality review

A designer quality review runs a designer review pass over a visual output (wiki, page, deck, surface) to remove AI slop and apply DESIGN.md foundations.

## When to use

- "make a designer-review pass".
- "use designer skills to style the wiki".
- "look like you haven't used designer skills. It's full of ai slop".

## Sizing

- **Tier S** — one surface reviewed, one-line findings.
- **Tier M** — one surface redesigned per DESIGN.md tokens, designer-reviewer verdict.
- **Tier L** — multiple surfaces or template changes; plan first.

## Routing

The entry shell sizes and routes design work to **product** (`leo-agentic-manager-product`): `leo-ui-designer` for the design, `leo-ui-designer-reviewer` for the adversarial critique. QA/security remain outside product — the entry shell decides if they are needed after the design review.

## Consent boundary

This skill routes to product for design work; it does not commit, push, or deploy. Ask before opening a PR or pushing to origin/main.

## Report, in this order

1. Status line first: `DONE`, `DONE_WITH_CONCERNS`, `BLOCKED` or `NEEDS_CONTEXT`, one line of why when not `DONE`, opening with the tier line.
2. Surfaces reviewed and AI-slop findings.
3. Designer and reviewer verdicts.
4. Whether QA/sign-off is needed (flagged for the entry shell).
5. Anything unverified or risky.
