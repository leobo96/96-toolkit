---
name: ux-rules
description: Use when defining user-facing forms, entity add/edit/remove flows, empty states, destructive actions, info callouts, validation and submit buttons.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
  effects:
    - writes_file: true
      paths:
        - <skill-specific>
      reason: Skill description indicates writing or creating content
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

# UX rules

Defines user-facing interaction rules for forms, entities, states and validation.

## Output shape

Deliver UX rules covering:

1. **Forms** — add/edit/remove flows for entities
2. **Empty states** — what to show when there's no data
3. **Destructive actions** — confirmation patterns for delete/archive
4. **Info callouts** — warning, info, success message treatment
5. **Validation** — field validation timing and error display
6. **Submit buttons** — disabled states, loading states, success feedback
7. **Scroll-spy navigation** — active state tracking for long pages

## Rules

- Never write production code
- A failed load offers a retry and never looks like an empty state; a failed save keeps what was typed. The full state list is in the journey flow.
- Leaving with unsaved work asks first. Success, failure and result counts are visible without hover.
- After a delete or a close, the design names where the user lands (next row, previous row, or the list heading).
- All rules reference design-system components and tokens
