# Team di prodotto

Il team di prodotto è dove le funzionalità vengono decise e costruite. Il PM raccoglie i requisiti tramite intervista e li trasforma in una decisione scritta e in lavoro sul tracker. Il product flow oltre la raccolta requisiti — design, prototipo, codice e revisione — non ha ancora un agente assegnato. L'entry shell (manager-product) consegna i requisiti a leo-pm, poi instrada l'artefatto a QA → Sicurezza → Piattaforma (ship gate).

```mermaid
flowchart LR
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

I ruoli non si conoscono: si citano solo con alias di intento e riportano soltanto al tech lead, senza passaggi diretti tra loro.

|| Ruolo | Fa | Skill ||
||---|---|---||
|| PM | Raccolta requisiti via intervista, PRD, tracker | 6 (solo requisiti) ||
|| Revisione PM | Qualità dei PRD, P0-P3 | 1 ||
|| Designer | Canvas, prototipi, percorsi utente, animazioni, UX | 6 ||
|| Revisore design | Critica, punteggi, pronto? | 1 ||
|| Prototipi | Builder + revisore prototipi interattivi | condivise ||
|| Ingegnere | Backend e frontend | 15 ||
|| Revisore eng | Convenzioni, velocità caricamento | 2 ||

> **Nessun agente di esecuzione del product flow.** Designer, ingegnere e i loro revisori esistono come ruoli, ma nessun agente è assegnato per eseguire il product flow completo (design → prototipo → codice → revisione). L'entry shell (manager-product) instrada i requisiti a leo-pm, poi consegna l'artefatto a QA → Sicurezza → Piattaforma.

## Flussi

### Dall'idea al tracker

1. Il PM raccoglie i requisiti tramite intervista e scrive una pagina PRD con una scheda delle decisioni.
2. Il PM trasforma il PRD in milestone e issue.
3. La revisione PM valuta il risultato.
4. L'entry shell (manager-product) consegna l'artefatto a QA → Sicurezza → Piattaforma.

Design, prototipo, codice e le loro revisioni non hanno un agente assegnato — attendono che venga creato il ruolo di esecuzione del product flow.

## Dove sta il codice

- `plugins/leo-agentic-manager-product/agents/`
- `plugins/leo-agentic-manager-product/skills/`
