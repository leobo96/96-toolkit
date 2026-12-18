---
name: source-driven-development
description: Use when verifying framework-specific implementation decisions against official documentation before coding.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of source-verified implementation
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

# Source-driven development

Every framework-specific code decision must be backed by official documentation. Training data goes stale, APIs get deprecated, best practices evolve. This ensures the code traces back to authoritative sources the user can check.

## Process

1. Detect stack and versions: read package.json or equivalent dependency file; state what you found explicitly
2. Fetch official documentation: the specific page for the feature being implemented, not the homepage. Source hierarchy: official docs > official blog/changelog > web standards references > compatibility tables
3. Implement following documented patterns: use API signatures from docs, not memory; if docs deprecate a pattern, do not use it
4. Cite your sources: full URLs in code comments and conversation; if a pattern cannot be verified, flag it explicitly as unverified

## When not to use

- Correctness does not depend on a specific version (renaming variables, fixing typos, moving files)
- Pure logic that works the same across all versions
- The user explicitly wants speed over verification

## Red flags

- Writing framework-specific code without checking the docs for that version
- Using "I believe" about an API instead of citing the source
- Citing Stack Overflow or blog posts instead of official documentation
- Using deprecated APIs because they appear in training data
- Delivering code without source citations for framework-specific decisions
