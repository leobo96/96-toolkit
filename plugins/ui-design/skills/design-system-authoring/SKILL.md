---
name: design-system-authoring
description: "Use when building, checking or changing a design system: tokens, components, contracts, templates, screen rules, decision map, AGENTS.md, harness, component checks or new-part triage."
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
    - writes_file: true
      paths:
        - <skill-specific>
      reason: Writes tokens, components, contracts and design-system documents
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

# Design system

**References first.** Do not design until the gate of the `design-repository` dependency has passed: references from Mobbin and from Refero, searched and recorded.

**DESIGN.md gate.** Before work, run the `model-designing` gate: P0 means stop, never design on a guess. A deviation from a token or rule is a finding or a recorded decision, never a quiet change.

## Parts

Read the reference of each part the work touches, before doing it.

| The work | Read |
|---|---|
| Semantic design tokens, the only place raw values live | `references/tokens.md` |
| React/TypeScript components built only from tokens | `references/components.md` |
| Per-component contracts | `references/contracts.md` |
| Whole-screen templates: list, detail, form | `references/templates.md` |
| Screen-level rules: surfaces, type, spacing, states, layout | `references/screen-rules.md` |
| The decision map: contracts indexed by job | `references/decision-map.md` |
| `AGENTS.md`, the read list for AI coding tools | `references/agents-md.md` |
| The harness: headless checks at desktop and phone widths | `references/harness.md` |
| CMP-01 to CMP-04: which components a screen may use | `references/component-checks.md` |
| Triage of labelled new parts | `references/triage.md` |
