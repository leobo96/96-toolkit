---
name: designing-diagrams
description: Use when creating charts and diagrams (architecture flows, flowcharts, sequence diagrams, state machines, data models, timelines, bar/line/pie/scatter charts) as self-contained HTML/SVG artifacts with an editorial design system.
user-invocable: false
capabilities:
  inputs:
    - name: goal
      type: string
      required: true
      description: Chart or diagram purpose and content (e.g., "auth service architecture flow" or "monthly signup bar chart")
    - name: type
      type: string
      required: true
      description: Diagram type (flowchart, sequence, state, data model, timeline) or chart type (bar, line, pie, scatter, histogram, funnel)
    - name: data
      type: string
      required: false
      description: Chart data values, labels, and series (required for chart types)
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

# Diagram and Chart Design

Create charts and diagrams as self-contained HTML files with inline SVG and an editorial design system.

## Supported Visual Types

**Charts:** bar, line, pie, scatter, histogram, funnel, heatmap, treemap, waterfall, Gantt, radar/spider, polar area, dumbbell, slopegraph, streamgraph, bump, beeswarm, box plot, marimekko, unit grid.

**Diagrams:** architecture, architecture delta, IT current-state, flowchart, sequence, state machine, ER/data model, steps, timeline, git graph, swimlane, quadrant, loop/flywheel, nested, tree, org chart, layer stack, exploded axonometric, axonometric plan, Venn, pyramid, Sankey, fishbone, Wardley map, kanban, user journey, service blueprint, deployment, dependency graph (arc diagram), UML class, story map, database schema, requirement traceability, event modeling, schedule network, packet structure, procedure chart.

## Style Guide Gate (First-Time Setup)

**Before generating your first chart or diagram in a new project, verify the style guide has been customized.**

Do not silently ship default-skinned visuals into a branded project.

1.  **Check tokens:** If tokens are defaults (paper `#f5f5f5`, ink `#2d3142`, accent `#bf4520`), **ask the user to customize** before proceeding.
2.  **Unattended runs:** If user input is unavailable, proceed with default skin and state beside the deliverable that it can be restyled on request.

## Core Rules

- **Semantics first:** Chart and diagram types describe behavior; layout happens automatically. Choose the type that matches the data shape, not the other way around.
- **Scrubbing:** Drafts are scrubbed before output: paths shrink to file names; emails, secrets, and IP addresses are redacted.
- **One idea per screen:** Above the style floor, the visual is yours. Keep it focused — one chart or diagram per artifact unless a composite is explicitly requested.
- **No speculative features:** Only chart or diagram what the project explicitly documents.
- **Charts need data:** Chart types require `data` input (values, labels, series). Diagrams need structural intent (nodes, edges, flow).

## Operational Workflow

1.  **Draft:** Define visual intent, type, and structure.
2.  **Generate:** Create the SVG/HTML artifact.
3.  **Review:** Show the user the draft.
4.  **Save:** Save the artifact only after user confirmation.

## Chart Selection Guide

| Data shape | Chart type |
|---|---|
| Parts of a whole | pie, funnel |
| Change over time | line, area |
| Categories compared | bar, dumbbell |
| Distribution | histogram, box plot, beeswarm |
| Correlation | scatter |
| Flow across stages | Sankey, funnel |
| Multi-variable | radar, polar area |
