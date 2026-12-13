# Org model

I sedici plugin sono una piccola casa di software organizzata a stella: un manager al centro, i lavoratori ai lati che non si conoscono tra loro.

```mermaid
flowchart TB
    E[("Entry Shell<br/>manager")]:::entry
    subgraph T1 ["Tier 1"]
        S[("Shared")]:::t1
        LIB[("Librarian")]:::t1
        G[("Guardians")]:::t1
    end
    subgraph T3P ["Tier 3 — Product"]
        leo-ux-researcher[("leo-ux-researcher")]:::t3
        D[("Design")]:::t3
        C[("Eng")]:::t3
    end
    subgraph T3I ["Tier 3 — Independent"]
        QA[("QA")]:::t3
        SEC[("Security")]:::t3
        PLAT[("Platform")]:::t3
        OPS[("Prod Ops")]:::t3
    end

    E -->|assegna| S
    E -->|assegna| LIB
    E -->|assegna| G
    E -->|assegna| leo-ux-researcher
    E -->|assegna| D
    E -->|assegna| C
    E -->|assegna| QA
    E -->|assegna| SEC
    E -->|assegna| PLAT
    E -->|assegna| OPS

    leo-ux-researcher -.->|riferisce| E
    D -.->|riferisce| E
    C -.->|riferisce| E
    QA -.->|riferisce| E
    SEC -.->|riferisce| E
    PLAT -.->|riferisce| E
    OPS -.->|riferisce| E

    classDef entry fill:#7b1fa2,stroke:#4a148c,stroke-width:3px
    classDef t1 fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    classDef t3 fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
```

- i lavoratori non si conoscono tra loro: il leo-ux-researcher non invia lavoro al designer, un revisore non invia correzioni al programmatore
- ogni lavoratore conosce solo il proprio plugin e le regole condivise, e riferisce al tech lead
- l'entry shell è il manager-product: assegna, smista e raccoglie i risultati
- QA e sicurezza sono pilastri indipendenti: mai la sessione che ha prodotto il lavoro
- l'agente che esegue l'intero flusso prodotto non esiste ancora
