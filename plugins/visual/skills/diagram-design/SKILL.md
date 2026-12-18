---
name: diagram-design
description: Use when creating branded architecture, flowcharts, sequence diagrams, state machines, data models, timelines, and other visual diagrams as self-contained HTML/SVG artifacts with an editorial design system.
user-invocable: false
capabilities:
  inputs:
    - name: goal
      type: string
      required: true
      description: Diagram purpose and content (e.g., "architecture flow of the auth service")
    - name: type
      type: string
      required: true
      description: Diagram type (e.g., sequence, flowchart, state, data model)
  outputs:
    - name: result
      type: string
      description: HTML/SVG file path and status
  preconditions: []
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
    timeout: 300
---

# Diagram Design

Create diagrams as self-contained HTML files with inline SVG and an editorial design system.

## Style Guide Gate (First-Time Setup)

**Before generating your first diagram in a new project, verify the style guide has been customized.**

Do not silently ship default-skinned diagrams into a branded project.

1.  **Check tokens:** If tokens are defaults (paper `#f5f5f5`, ink `#2d3142`, accent `#bf4520`), **ask the user to customize** before proceeding.
2.  **Unattended runs:** If user input is unavailable, proceed with default skin and state beside the deliverable that it can be restyled on request.

## Core Rules

- **Semantics first:** Diagram types describe behavior; layout happens automatically.
- **Scrubbing:** Drafts are scrubbed before output: paths shrink to file names; emails, secrets, and IP addresses are redacted.
- **One idea per screen:** Above the style floor, the diagram is yours. Keep it focused.
- **No speculative features:** Only diagram what the project explicitly documents.

## Operational Workflow

1.  **Draft:** Define diagram intent and structure.
2.  **Generate:** Create the SVG/HTML artifact.
3.  **Review:** Show the user the draft.
4.  **Save:** Save the artifact only after user confirmation.
