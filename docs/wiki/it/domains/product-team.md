# Team di prodotto

il team di prodotto decide e costruisce le funzionalità, ma il product flow oltre i requisiti non ha ancora un agente di esecuzione

```mermaid
flowchart LR
    subgraph Flow ["Product flow - solo requisiti"]
        R1[("leo-ux-researcher requisiti intervista")]
    end
    QA[("QA gate")]
    SEC[("Security gate")]
    PLAT[("Piattaforma ship gate")]
    R1 -->|PRD + lavoro tracker| QA
    QA -->|verdetto| SEC
    SEC -->|verdetto| PLAT
```

- lo ux-researcher raccoglie i requisiti tramite intervista e scrive il PRD
- i ruoli non si conoscono e riportano solo al tech lead
- nessun agente è assegnato a design, prototipo, codice e loro revisioni
- l'entry shell consegna l'artefatto a QA, sicurezza e piattaforma
- la revisione ux-researcher valuta la qualità dei PRD con punteggi P0-P3
