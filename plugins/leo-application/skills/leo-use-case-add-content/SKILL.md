---
name: leo-use-case-add-content
description: Use when the person asks to add a new page, post, or note to the personal site; request type = add content.
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: leo-agentic-librarian
      reason: References leo-agentic-librarian in skill body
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


# Request type: add content

An add-content request creates a new page, post, or note on the personal site. If it is markdown content only, it goes through the librarian; if it requires components, routes, or styling, it is design/coding work and routes to product.

## When to use

- "add a new notes page", "publish a work note", "create a blog post".
- New markdown content for the site.

## Sizing

- **Tier S** — one markdown file, frontmatter only, no new component.
- **Tier M** — new page reusing existing components and layout, no design decisions.
- **Tier L** — new surface needing components, routes, or tokens: route to product via `leo-agentic-manager-product` (leo-ui-designer → leo-eng).

## Routing

Markdown-only content: entry shell routes to `leo-agentic-librarian` (builder) to write the page in `docs/raw_sources/` or the site's content folder, following the site's no-rebuild fetch pattern. Content requiring design or coding: route to **product** (`leo-agentic-manager-product`), which orchestrates designer → coder → reviewer.

## Consent boundary

This skill writes content files only; it does not commit, push, or deploy. Ask before opening a PR or pushing to origin/main.

## Report, in this order

1. Status line first: `DONE`, `DONE_WITH_CONCERNS`, `BLOCKED` or `NEEDS_CONTEXT`, one line of why when not `DONE`, opening with the tier line.
2. Content added: path and type (markdown page / coded page routed to product).
3. Checks run (if coded, typecheck/build/lint via product).
4. Anything unverified or risky.
