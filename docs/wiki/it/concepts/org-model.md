# Modello organizzativo

I sedici plugin sono una piccola azienda software a stella. I chart sotto spiegano chi fa cosa; le parole servono a spiegarli.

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
    E[("Entry Shell<br/>(= manager-product)")]:::entry

    subgraph RouteTo ["Instrada a"]
        direction TB
        MP[("Manager<br/>Product")]:::route
        LPM[("leo-pm<br/>requisiti<br/>solo intervista")]:::route
        QA[("QA")]:::route
        SEC[("Security")]:::route
        DOC[("Doc")]:::route
    end

    REQ -->|dimensionata S/M/L| E
    E -->|nuova feature| MP
    MP -->|requisiti via intervista| LPM
    LPM -->|PRD + lavoro tracker| E
    E -->|bugfix → QA| QA
    QA -->|verdetto| DOC
    SEC -->|verdetto| DOC

    classDef req fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef entry fill:#7b1fa2,stroke:#4a148c,stroke-width:3px
    classDef route fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

L'entry shell è il manager-product (orchestratore). I requisiti di prodotto vengono raccolti tramite leo-pm con un'intervista; leo-pm produce solo il PRD deciso e il lavoro sul tracker, non esegue il product flow e non dispatcha designer, programmatore o revisore. L'agente che esegue il product flow completo non esiste ancora — il lavoro di prodotto oltre la raccolta requisiti non ha un agente assegnato. Dopo i requisiti, l'artefatto va a QA → Sicurezza → Piattaforma (ship gate) in sequenza. I bugfix bypassano il manager-product e vanno direttamente a QA.

```mermaid
flowchart TB
    subgraph Flow ["Product flow — solo requisiti (nessun agente di esecuzione)"]
        R1[("leo-pm<br/>requisiti<br/>intervista")]:::step
    end

    QA[("QA gate")]:::gate
    SEC[("Security gate")]:::gate
    PLAT[("Piattaforma<br/>ship gate")]:::gate

    R1 -->|PRD + lavoro tracker| QA
    QA -->|verdetto| SEC
    SEC -->|verdetto| PLAT

    classDef step fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef gate fill:#ffe0b2,stroke:#ef6c00,stroke-width:2px
```

**Passo requisiti:** brief in (Intent, Goal, Inputs, Constraints, Acceptance, Outside data, Transport and tier), report out (Outcome, Artifact, Changed, Checks, Unverified, Outside requests, Open needs). Manca goal o artifact di input → `blocked`.

**Manager-product (entry shell):** dimensiona e instrada, scrive il brief di una riga per leo-pm, raccoglie il report PRD + lavoro tracker, poi consegna l'artefatto a QA → Sicurezza → Piattaforma. Zero peer-to-peer tra ruoli; ogni handoff passa attraverso il manager-product.

**Indipendenza:** QA e Sicurezza sono pilastri indipendenti — mai la sessione che ha prodotto il lavoro. L'agente di esecuzione del product flow completo non esiste ancora.

## Dove sta il codice

- `plugins/leo-agentic-manager-entry/agents/leo-agentic-manager-entry.md`
- `plugins/leo-agentic-manager-product/skills/leo-agentic-manager-product-flow-coordination/`
- `plugins/leo-agentic-librarian/agents/`
- `ARCHITECTURE.md`
