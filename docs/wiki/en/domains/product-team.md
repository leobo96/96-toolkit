# Product team

Il team prodotto è dove le funzionalità vengono decise e costruite. Il PM raccoglie i requisiti tramite intervista e li trasforma in una decisione scritta e lavoro sul tracker.

```mermaid
flowchart LR
    subgraph Flow ["Flusso prodotto — solo requisiti (nessun agente di esecuzione ancora)"]
        R1[("leo-ux-researcher<br/>intervista<br/>requisiti")]:::step
    end

    QA[("Gate QA")]:::gate
    SEC[("Gate sicurezza")]:::gate
    PLAT[("Gate platform<br/>spedizione")]:::gate

    R1 -->|PRD + lavoro tracker| QA
    QA -->|verdetto| SEC
    SEC -->|verdetto| PLAT

    classDef step fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef gate fill:#ffe0b2,stroke:#ef6c00,stroke-width:2px
```

- ruoli: PM (requisiti, PRD, tracker), PM review (qualità PRD, punteggi P0-P3), Designer (canvas, prototipi, journey, animazione, UX), Design review, Prototypes, Engineer (backend e frontend), Eng review
- i ruoli non si conoscono: citano solo alias di intento e riferiscono solo al tech lead, nessun passaggio diretto tra loro
- designer, ingegnere e i loro revisori esistono come ruoli, ma nessun agente è assegnato a eseguire il flusso prodotto completo (design → prototipo → codice → revisione)
- l'entry shell (manager-product) instrada i requisiti a leo-ux-researcher, poi passa l'artefatto a QA → sicurezza → platform
