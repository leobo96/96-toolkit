# Product team

Il team prodotto decide le funzionalità e le costruisce. L'ux-researcher raccoglie i requisiti tramite intervista e li trasforma in una decisione scritta e lavoro sul tracker.

```mermaid
flowchart LR
    subgraph Flow ["Flusso prodotto — solo requisiti (nessun agente di esecuzione ancora)"]
        R1[("leo-ux-researcher<br/>intervista<br/>requisiti")]:::step
    end

    QA[("Gate QA")]:::gate
    SEC[("Gate sicurezza")]:::gate
    PLAT[("Gate platform<br/>spedizione")]:::gate]

    R1 -->|PRD + lavoro tracker| QA
    QA -->|verdetto| SEC
    SEC -->|verdetto| PLAT

    classDef step fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef gate fill:#ffe0b2,stroke:#ef6c00,stroke-width:2px]
```

- l'ux-researcher decide requisiti, PRD e lavoro sul tracker; la revisione ux-researcher valuta i PRD con punteggi P0-P3
- designer, ingegnere e i loro revisori esistono come ruoli, ma nessun agente esegue il flusso completo
- i ruoli non si conoscono: citano solo alias di intento e riferiscono solo al tech lead
- l'entry shell instrada i requisiti a leo-ux-researcher, poi passa l'artefatto a QA, sicurezza e platform
