# Modello organizzativo

I quindici plugin sono una piccola azienda software a stella. I chart sotto spiegano chi fa cosa; le parole servono a spiegarli.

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

Una regola dà forma al resto: i collaboratori non si conoscono tra loro. Il PM non manda lavoro al designer, un revisore non manda correzioni al programmatore, il plugin della piattaforma non conosce una skill di QA. Ogni ruolo sa solo del proprio plugin e delle regole condivise, e riporta al tech lead.

```mermaid
flowchart TD
    REQ[("Richiesta<br/>nuova feature<br/>o bugfix")]:::req
    E[("Entry Shell")]:::entry

    subgraph RouteTo ["Instrada a"]
        direction TB
        MP[("Manager<br/>Product")]:::route
        QA[("QA")]:::route
        SEC[("Security")]:::route
        DOC[("Doc")]:::route
    end

    REQ -->|dimensionata S/M/L| E
    E -->|nuova feature| MP
    E -->|bugfix → QA| QA
    MP -->|dopo specs-review| QA
    MP -->|dopo coder-review| SEC
    QA -->|verdetto| DOC
    SEC -->|verdetto| DOC

    classDef req fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef entry fill:#7b1fa2,stroke:#4a148c,stroke-width:3px
    classDef route fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

Il product flow del manager-product: ogni passo è brief in, report + artifact out. Il manager scrive i brief, raccoglie i report, non esegue mai il lavoro del passo. I bugfix non entrano nel product flow: vanno direttamente a QA.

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

    M -->|brief| S1
    S1 -->|report + artifact| S2
    S2 -->|report + artifact| S3
    S3 -->|report + artifact| S4
    S4 -->|report + artifact| S5
    S5 -->|report + artifact| S6
    S6 -->|report + artifact| S7
    S7 -->|report + artifact| S8
    S8 -->|report + artifact| S9
    S9 -->|report + artifact| S10

    M -.->|reports| S1
    M -.->|reports| S2
    M -.->|reports| S3
    M -.->|reports| S4
    M -.->|reports| S5
    M -.->|reports| S6
    M -.->|reports| S7
    M -.->|reports| S8
    M -.->|reports| S9
    M -.->|reports| S10

    classDef step fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef mgr fill:#7b1fa2,stroke:#4a148c,stroke-width:3px
```

**Ogni passo:** brief in (Intent, Goal, Inputs, Constraints, Acceptance, Outside data, Transport and tier), report out (Outcome, Artifact, Changed, Checks, Unverified, Outside requests, Open needs). Manca goal o artifact di input → `blocked`.

**Manager:** dimensiona, instrada, scrive i brief, raccoglie i report. Zero peer-to-peer tra ruoli; ogni handoff passa attraverso il manager.

**Indipendenza:** i passi di revisione girano spawnati o in sessione fresca, mai impersonati da chi ha prodotto il lavoro.

## Dove sta il codice

- `plugins/leo-agentic-manager-entry/agents/leo-agentic-manager-entry.md`
- `plugins/leo-agentic-manager-product/skills/leo-agentic-manager-product-flow-coordination/`
- `plugins/leo-agentic-librarian/agents/`
- `ARCHITECTURE.md`
