# Org model

The fifteen plugins are a small software company laid out as a star. The charts below explain who does what; words serve the charts.

```mermaid
flowchart TB
    subgraph T0 ["Tier 0"]
        E[("Entry Shell")]:::t0
    end

    subgraph T1 ["Tier 1"]
        direction TB
        S[("Shared")]:::t1
        LIB[("Librarian")]:::t1
        G[("Guardians")]:::t1
    end

    subgraph T3P ["Tier 3 — Product"]
        direction TB
        PM[("PM")]:::t3
        D[("Design")]:::t3
        C[("Eng")]:::t3
    end

    subgraph T3I ["Tier 3 — Independent"]
        direction TB
        QA[("QA")]:::t3
        SEC[("Security")]:::t3
        PLAT[("Platform")]:::t3
        OPS[("Prod Ops")]:::t3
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
    E[("Entry Shell")]:::entry

    subgraph RouteTo ["Routes to"]
        direction TB
        MP[("Manager<br/>Product")]:::route
        QA[("QA")]:::route
        SEC[("Security")]:::route
        DOC[("Doc")]:::route
    end

    REQ -->|sized S/M/L| E
    E -->|new feature| MP
    E -->|bugfix → QA| QA
    MP -->|after specs-review| QA
    MP -->|after coder-review| SEC
    QA -->|verdict| DOC
    SEC -->|verdict| DOC

    classDef req fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef entry fill:#7b1fa2,stroke:#4a148c,stroke-width:3px
    classDef route fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

The manager-product's product flow: every step is brief in, report + artifact out. The manager writes briefs, collects reports, and never does the step's work. Bugfixes do not enter the product flow: they go directly to QA.

```mermaid
flowchart TB
    subgraph Flow ["Product flow"]
        S1["1. Specs"]:::step
        S2["2. Specs review"]:::step
        S3["3. Visual-design completeness"]:::step
        S4["4. Design canvas"]:::step
        S5["5. Design canvas review"]:::step
        S6["6. Design prototype"]:::step
        S7["7. Design prototype review"]:::step
        S8["8. Code"]:::step
        S9["9. Code review"]:::step
        S10["10. Ship gate"]:::step
    end

    M[("Manager")]:::mgr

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
