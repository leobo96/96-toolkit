# Product team

The product team is where features are decided and built. The PM turns an idea into a written decision and tracker work. The designer specifies screens, flows and motion on a canvas, never in production code. The engineer implements backend and frontend code to the repo's conventions. Each of them has a reviewer that oversees the work without being a step after it.

The product flow of the manager-product follows ten steps, each with brief in and report + artifact out:

```mermaid
flowchart LR
    subgraph Flow ["Product flow — brief in, report + artifact out"]
        S1["1. Specs<br/>leo-pm"]:::step
        S2["2. Specs review<br/>leo-pm-reviewer"]:::step
        S3["3. Visual-design completeness<br/>leo-ui-designer-reviewer"]:::step
        S4["4. Design canvas<br/>leo-ui-designer"]:::step
        S5["5. Design canvas review<br/>leo-ui-designer-reviewer"]:::step
        S6["6. Design prototype<br/>leo-ui-designer-prototype-builder"]:::step
        S7["7. Design prototype review<br/>leo-ui-designer-prototype-reviewer"]:::step
        S8["8. Code<br/>leo-eng"]:::step
        S9["9. Code review<br/>leo-eng-reviewer"]:::step
        S10["10. Ship gate<br/>QA → platform"]:::step
    end

    M[("Manager<br/>leo-pm +<br/>flow-coordination<br/>skill")]:::mgr

    M -->|writes brief| S1
    S1 -->|report + artifact| S2
    S2 -->|report + artifact| S3
    S3 -->|report + artifact| S4
    S4 -->|report + artifact| S5
    S5 -->|report + artifact| S6
    S6 -->|report + artifact| S7
    S7 -->|report + artifact| S8
    S8 -->|report + artifact| S9
    S9 -->|report + artifact| S10

    M -.->|collects reports| S1
    M -.->|collects reports| S2
    M -.->|collects reports| S3
    M -.->|collects reports| S4
    M -.->|collects reports| S5
    M -.->|collects reports| S6
    M -.->|collects reports| S7
    M -.->|collects reports| S8
    M -.->|collects reports| S9
    M -.->|collects reports| S10

    classDef step fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef mgr fill:#7b1fa2,stroke:#4a148c,stroke-width:3px
```

Roles do not know each other: they cite only intent aliases and report only to the tech lead, with no direct handoffs between them.

| Role | Does | Skills |
|---|---|---|
| PM | Ideas, PRD, product context, tracker | 6 |
| PM review | PRD quality, P0-P3 | 1 |
| Designer | Canvas, prototypes, user journeys, animation, UX | 6 |
| Design review | Critique, scores, ready? | 1 |
| Prototypes | Builder + interactive prototype reviewer | shared |
| Engineer | Backend and frontend | 15 |
| Eng review | Conventions, load speed | 2 |

## Flows

### From idea to tracker

1. The PM writes a PRD page with a decisions tab.
2. Optionally, prototypes go to a vote.
3. The PM turns the PRD into milestones and issues.
4. The PM review assesses the result.

### From design to code

1. The designer writes a canvas spec or user journey.
2. The design reviewer verifies it.
3. The engineer implements it from the spec and runs targeted checks.
4. The eng reviewer checks the diff against conventions, and QA approves.

## Where the code lives

- `plugins/leo-agentic-manager-product/agents/`
- `plugins/leo-agentic-manager-product/skills/`
