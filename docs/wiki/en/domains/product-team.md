# Product team

The product team is where features are decided and built. The PM gathers requirements by interview and turns them into a written decision and tracker work. The product flow beyond requirements gathering — design, prototype, code and review — has no assigned agent yet. The entry shell (manager-product) hands requirements to leo-pm, then routes the artefact to QA → Security → Platform (ship gate).

```mermaid
flowchart LR
    subgraph Flow ["Product flow — requirements only (no execution agent yet)"]
        R1[("leo-pm<br/>requirements<br/>interview")]:::step
    end

    QA[("QA gate")]:::gate
    SEC[("Security gate")]:::gate
    PLAT[("Platform<br/>ship gate")]:::gate

    R1 -->|PRD + tracker work| QA
    QA -->|verdict| SEC
    SEC -->|verdict| PLAT

    classDef step fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef gate fill:#ffe0b2,stroke:#ef6c00,stroke-width:2px
```

Roles do not know each other: they cite only intent aliases and report only to the tech lead, with no direct handoffs between them.

|| Role | Does | Skills ||
||---|---|---||
|| PM | Requirements via interview, PRD, tracker | 6 (requirements only) ||
|| PM review | PRD quality, P0-P3 | 1 ||
|| Designer | Canvas, prototypes, user journeys, animation, UX | 6 ||
|| Design review | Critique, scores, ready? | 1 ||
|| Prototypes | Builder + interactive prototype reviewer | shared ||
|| Engineer | Backend and frontend | 15 ||
|| Eng review | Conventions, load speed | 2 ||

> **No product-flow execution agent yet.** Designer, engineer and their reviewers exist as roles, but no agent is assigned to run the ten-step product flow (design → prototype → code → review). The entry shell (manager-product) routes requirements to leo-pm, then hands the artefact to QA → Security → Platform.

## Flows

### From idea to tracker

1. The PM gathers requirements by interview and writes a PRD page with a decisions tab.
2. The PM turns the PRD into milestones and issues.
3. The PM review assesses the result.
4. The entry shell (manager-product) hands the artefact to QA → Security → Platform.

Design, prototype, code and their reviews have no assigned agent — they wait for the product-flow execution role to be created.

## Where the code lives

- `plugins/leo-agentic-manager-product/agents/`
- `plugins/leo-agentic-manager-product/skills/`
