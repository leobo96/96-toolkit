---
name: templates-designing
description: Use when defining whole-screen templates — list, detail, form — each built from components and carrying its own contract.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: design-repository
      reason: No design before Mobbin and Refero references
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

# Design-system templates

**References first.** Do not design until the gate of the `design-repository` dependency has passed: references from Mobbin and from Refero, searched and recorded.

Templates are whole screens built from components: a list page, a detail page and a form page. Each template has a contract.

## Output shape

Three templates in `src/templates/`: list, detail, form. Each has a contract (what it is, when to use it, never, which components it uses, which checks enforce it).

## Rules

- A screen starts from the template that fits its job
- Templates use only contracted components; no new variants, no restyling
