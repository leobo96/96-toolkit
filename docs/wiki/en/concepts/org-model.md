# Org model

The fifteen plugins model a small software company laid out as a star. The charts below explain who does what; words serve the charts.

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

## What it does

When you ask an agent for a change, it does not do everything itself. It acts like a company with roles. A tech lead decides how big the change is and who should do it. A product team turns ideas into specs, designs and code. Independent checkers sign off before anything ships. Each role has one job and a fixed set of skills, so a reviewer never grades its own work and a designer never writes production code.

One rule shapes everything else: **workers do not know each other.** The PM does not send work to the designer, a reviewer does not send fixes to the coder, and the platform plugin does not know a QA skill exists. Each worker knows only its own plugin and the shared rules, and reports to the tech lead, which decides who acts next.

## How it is built

Every plugin is a module of one of three kinds. In role modules the agent is the interface: a caller declares an intent, for example "quality gate", and the registry alias resolves it to the role's agent, never to one of its skills. Skills are the role's private implementation, reached through the lanes its agent file declares. In library modules there is no agent facade: the interface is the skill, port or command the alias names. `leo-repo-guardians` is the enforced case: hooks and lint rules that act on their own and expose nothing to call.

The same role interface has two transports. Impersonation is the default: the tech lead resolves the intent through the registry, loads only the lane's skill plus the role's always-on skills, adopts its contract and closes with its report. Spawning a subagent is the motivated exception, only for independence, real parallelism, context protection, or tool restrictions the harness must enforce. A reviewer or gate is never impersonated by the session that produced the work it judges.

## Flows

### A feature or a bugfix from idea to ship

The entry flow is use-case driven: a new feature **or a bugfix** is routed to the manager-product (leo-pm + flow-coordination skill), which runs the product flow. Then come QA, security and documentation — each a Tier 3 independent pillar reporting to the tech lead.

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
    E -->|new feature or bugfix| MP
    MP -->|after specs-review...| QA
    MP -->|after coder-review| SEC
    QA -->|verdict| DOC
    SEC -->|verdict| DOC

    classDef req fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef entry fill:#7b1fa2,stroke:#4a148c,stroke-width:3px
    classDef route fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

The product flow of the manager-product follows ten steps, each with brief in and report + artifact out:

```mermaid
flowchart LR
    subgraph Flow ["Product flow — brief in, report + artifact out"]
        S1["1. Specs<br/>leo-pm<br/>idea / bugfix → PRD"]:::step
        S2["2. Specs review<br/>leo-pm-reviewer<br/>PRD → audit report"]:::step
        S3["3. Visual-design completeness<br/>leo-design-reviewer<br/>PRD → completeness verdict"]:::step
        S4["4. Design canvas<br/>leo-design<br/>PRD → canvas spec"]:::step
        S5["5. Design canvas review<br/>leo-design-reviewer<br/>canvas → audit report"]:::step
        S6["6. Design prototype<br/>leo-design-prototype-builder<br/>canvas → artifact + ledger"]:::step
        S7["7. Design prototype review<br/>leo-design-prototype-reviewer<br/>artifact → usability scores"]:::step
        S8["8. Code<br/>leo-eng<br/>canvas → implemented code"]:::step
        S9["9. Code review<br/>leo-eng-reviewer<br/>diff → convention + speed findings"]:::step
        S10["10. Ship gate<br/>QA → platform<br/>verdict → release"]:::step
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

Every step is a function: brief in, report + artifact out. The manager owns the flow, routes each step to its role, and never does the step's work itself. Bugfixes enter at step 1 (specs) just like new features: the manager sizes the bugfix, writes the brief, and routes it through the same flow.

Trivial bugfixes may collapse steps 4–7 (no prototype needed), but the manager decides that, not the role.

**Brief contract** (every step receives before opening): Intent, Goal, Inputs (previous step's artifact by reference), Constraints, Acceptance, Outside data, Transport and tier. Missing goal or missing input artifact where the step needs one: return `blocked` naming the missing field.

**Report contract** (every step returns at close): Outcome, Artifact, Changed, Checks, Unverified, Outside requests, Open needs.

**Manager responsibilities:** size and route, write briefs, collect reports, zero peer-to-peer (roles never call each other; every handoff goes through the manager), never does the work.

**Independence:** review steps (specs-review, design-canvas-review, design-prototype-review, coder-review) are spawned or fresh session, never impersonated by the session that produced the work they judge. The manager dispatches them with motivation stated.

## Where the code lives

- `plugins/leo-agentic-manager-entry/agents/leo-agentic-manager-entry.md`: routing, tiers and the agent budget
- `plugins/leo-repo-management/skills/leo-repo-management-assign-issue/`: issue assignment
- `plugins/leo-repo-management/skills/leo-repo-management-routing/`: routing and tiers
- `plugins/leo-agentic-manager-product/agents/`: the eight product agents
- `plugins/leo-agentic-manager-product/skills/leo-agentic-manager-product-flow-coordination/`: flow coordination skill
- `plugins/leo-agentic-librarian/agents/`: librarian builder and reviewer
- `plugins/leo-agentic-librarian/skills/`: wiki curation and docs governance skills
- `ARCHITECTURE.md`, sections "Org model", "Product flow" and "Entry flow"
