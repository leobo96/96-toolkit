---
name: leo-ui-copy-rules
description: Use when writing or reviewing user-facing copy, translation/glossary content, and Italian copy: voice, tone and language conventions.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

# UI copy rules

Defines writing and review conventions for user-facing copy.

## Output shape

Deliver copy rules covering:

1. **Voice and tone** — brand voice for UI copy
2. **Translation/glossary** — approved terms and translations
3. **Italian copy** — language conventions for Italian localization
4. **Clarify copy** — when to ask for clarification on ambiguous copy
5. **Unslop writing** — removing filler and AI-isms from UI text

## Rules

- Never write production code
- Copy references component names from the design system
