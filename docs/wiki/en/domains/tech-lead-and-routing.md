# Tech lead and routing

Il tech lead è l'agente predefinito di ogni sessione. Dimensiona ogni cambiamento come livello S, M o L, lo pianifica, lo instrada al ruolo giusto, coordina revisione e QA, e riporta l'esito per primo.

```mermaid
flowchart TD
    REQ[("Richiesta<br/>nuova funzionalità<br/>o bugfix")]:::req
    E[("Entry Shell")]:::entry

    subgraph RouteTo ["Instrada a"]
        direction TB
        MP[("Manager<br/>Prodotto")]:::route
        LPM[("leo-ux-researcher<br/>solo intervista<br/>requisiti")]:::route
        QA[("QA")]:::route
        SEC[("Sicurezza")]:::route
        DOC[("Doc")]:::route
    end

    REQ -->|dimensionato S/M/L| E
    E -->|nuova funzionalità| MP
    MP -->|requisiti tramite intervista| LPM
    LPM -->|PRD + lavoro tracker| E
    E -->|bugfix → QA| QA
    QA -->|verdetto| DOC
    SEC -->|verdetto| DOC

    classDef req fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef entry fill:#7b1fa2,stroke:#4a148c,stroke-width:3px
    classDef route fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

- livello S: al massimo tre file in un modulo, nessuna nuova astrazione, dipendenza, schema o cambiamento infrastrutturale
- livello M: qualsiasi cambiamento di logica backend, schema o handler
- livello L: una funzionalità o una domanda di design aperta, spedisce come una PR ombrello con una sub-PR per task
- il tech lead raggiunge ogni ruolo direttamente: leo-ux-researcher, designer, ingegnere e i loro revisori, platform per rilascio e infrastruttura, product ops per triage, QA e sicurezza per i sì, e DevEx per la salute degli agenti
