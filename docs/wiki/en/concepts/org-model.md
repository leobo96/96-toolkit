# Org model

The fifteen plugins are a small software company laid out as a star. The charts below explain who does what; words serve the charts.

```mermaid
flowchart TB
    subgraph T0 ["Tier 0 — Tech Lead / Entry Shell"]
        E[("leo-agentic-manager-entry<br/>sizes & routes<br/>only outside-system caller")]:::t0
    end

    subgraph T1 ["Tier 1 — Libraries & Enforced"]
        S[("leo-repo-shared<br/>handoff, team messages, slides")]:::t1
        LIB[("leo-agentic-librarian<br/>docs governance, wiki curation<br/>builder + reviewer")]:::t1
        G[("leo-repo-guardians<br/>hooks, guards, Biome lint")]:::t1
    end

    subgraph T3P ["Tier 3 — Product Team (via lead)"]
        PM[("leo-pm<br/>idea → PRD → tracker")]:::t3
        D[("leo-design<br/>canvas, motion, prototype")]:::t3
        C[("leo-eng<br/>backend & frontend code")]:::t3
    end

    subgraph T3I ["Tier 3 — Independent pillars"]
        QA[("leo-agentic-qa<br/>QA sign-off gate")]:::t3
        SEC[("leo-agentic-security<br/>security sign-off gate")]:::t3
        PLAT[("leo-agentic-platform<br/>CI/CD, ship, promote")]:::t3
        OPS[("leo-repo-prod-ops<br/>triage, support ops")]:::t3
    end

    E -->|directs| S
    E -->|directs| LIB
    E -->|directs| G
    E -->|directs| PM
    E -->|directs| D
    E -->|directs| C
    E -->|directs| QA
    E -->|directs| SEC
    E -->|directs| PLAT
    E -->|directs| OPS

    PM -.->|reports| E
    D -.->|reports| E
    C -.->|reports| E
    QA -.->|reports| E
    SEC -.->|reports| E
    PLAT -.->|reports| E
    OPS -.->|reports| E

    classDef t0 fill:#7b1fa2,stroke:#4a148c,stroke-width:3px
    classDef t1 fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    classDef t3 fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
```

One rule shapes the rest: workers do not know each other. The PM does not send work to the designer, a reviewer does not send fixes to the coder, and the platform plugin does not know a QA skill exists. Each worker knows only its own plugin and the shared rules, and reports to the tech lead.

```mermaid
flowchart TD
    REQ[("Request<br/>new feature<br/>or bugfix")]:::req
    E[("Entry shell<br/>leo-agentic-manager-entry<br/>Tier 0 — sizes & routes")]:::entry

    subgraph RouteTo ["Routes to"]
        MP[("manager-product<br/>leo-pm + flow-coordination")]:::route
        QA[("QA<br/>leo-agentic-qa<br/>sign-off gate")]:::route
        SEC[("Security<br/>leo-agentic-security<br/>sign-off gate")]:::route
        DOC[("Documentation<br/>leo-agentic-librarian<br/>builder/reviewer")]:::route
    end

    REQ -->|sized S/M/L| E
    E -->|new feature| MP
    E -->|bugfix → QA| QA
    MP -->|after specs-review...| QA
    MP -->|after coder-review| SEC
    QA -->|verdict| DOC
    SEC -->|verdict| DOC

    classDef req fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef entry fill:#7b1fa2,stroke:#4a148c,stroke-width:3px
    classDef route fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

The manager-product's product flow: every step is brief in, report + artifact out. The manager writes briefs, collects reports, and never does the step's work. Bugfixes do not enter the product flow: they go directly to QA.

```mermaid
flowchart LR
    subgraph Flow ["Product flow — brief in, report + artifact out"]
        S1["1. Specs<br/>leo-pm"]:::step
        S2["2. Specs review<br/>leo-pm-reviewer"]:::step
        S3["3. Visual-design completeness<br/>leo-design-reviewer"]:::step
        S4["4. Design canvas<br/>leo-design"]:::step
        S5["5. Design canvas review<br/>leo-design-reviewer"]:::step
        S6["6. Design prototype<br/>leo-design-prototype-builder"]:::step
        S7["7. Design prototype review<br/>leo-design-prototype-reviewer"]:::step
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

**Every step:** brief in (Intent, Goal, Inputs, Constraints, Acceptance, Outside data, Transport and tier), report out (Outcome, Artifact, Changed, Checks, Unverified, Outside requests, Open needs). Missing goal or input artifact → `blocked`.

**Manager:** sizes, routes, writes briefs, collects reports. Zero peer-to-peer between roles; every handoff goes through the manager.

**Independence:** review steps run spawned or in a fresh session, never impersonated by the session that produced the work.

## Where the code lives

- `plugins/leo-agentic-manager-entry/agents/leo-agentic-manager-entry.md`
- `plugins/leo-agentic-manager-product/skills/leo-agentic-manager-product-flow-coordination/`
- `plugins/leo-agentic-librarian/agents/`
- `ARCHITECTURE.md`
