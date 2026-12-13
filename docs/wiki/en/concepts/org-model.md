# Org model

The sixteen plugins are a small software company laid out as a star. The charts below explain who does what; words serve the charts.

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
    E[("Entry Shell<br/>(= manager-product)")]:::entry

    subgraph RouteTo ["Routes to"]
        direction TB
        MP[("Manager Product<br/>= Entry Shell")]:::route
        LPM[("leo-pm<br/>requirements<br/>interview only")]:::route
        QA[("QA")]:::route
        SEC[("Security")]:::route
        DOC[("Doc")]:::route
    end

    REQ -->|sized S/M/L| E
    E -->|new feature| MP
    MP -->|requirements via interview| LPM
    LPM -->|PRD + tracker work| E
    E -->|bugfix → QA| QA
    QA -->|verdict| DOC
    SEC -->|verdict| DOC

    classDef req fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef entry fill:#7b1fa2,stroke:#4a148c,stroke-width:3px
    classDef route fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

The entry shell is the manager-product (orchestrator). Product requirements are gathered through leo-pm by interview; leo-pm produces the decided PRD and tracker work only, and does not run the product flow or dispatch designer, coder or reviewer roles. The agent that executes the full product flow does not exist yet — product work beyond requirements gathering has no assigned agent. After requirements, the artefact goes to QA → Security → Platform (ship gate) in sequence. Bugfixes bypass the manager-product and go straight to QA.

```mermaid
flowchart TB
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

**Requirements step:** brief in (Intent, Goal, Inputs, Constraints, Acceptance, Outside data, Transport and tier), report out (Outcome, Artifact, Changed, Checks, Unverified, Outside requests, Open needs). Missing goal or input artifact → `blocked`.

**Manager-product (entry shell):** sizes and routes, writes the one-line brief for leo-pm, collects the PRD + tracker work report, then hands the artefact to QA → Security → Platform. Zero peer-to-peer between roles; every handoff goes through the manager-product.

**Independence:** QA and Security are independent pillars — never the session that produced the work. The full product-flow execution agent does not exist yet.

## Where the code lives

- `plugins/leo-agentic-manager-entry/agents/leo-agentic-manager-entry.md`
- `plugins/leo-agentic-manager-product/skills/leo-agentic-manager-product-flow-coordination/`
- `plugins/leo-agentic-librarian/agents/`
- `ARCHITECTURE.md`
