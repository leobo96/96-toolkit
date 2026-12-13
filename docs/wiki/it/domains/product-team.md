# Team di prodotto

Il team di prodotto è dove le funzionalità vengono decise e costruite. Il PM trasforma un'idea in una decisione scritta e in lavoro sul tracker. Il designer specifica schermate, flussi e animazioni su un canvas, mai in codice di produzione. L'ingegnere implementa codice backend e frontend secondo le convenzioni del repo. Ognuno ha un revisore che sorveglia il lavoro senza essere un passaggio successivo.

Il product flow del manager-product segue dieci passi, ciascuno con brief in input e report + artifact in output:

```mermaid
flowchart LR
    subgraph Flow ["Product flow — brief in, report + artifact out"]
        S1["1. Specs<br/>leo-pm"]:::step
        S2["2. Specs review<br/>leo-pm-reviewer"]:::step
        S3["3. Visual-design completeness<br/>leo-ui-designer-reviewer"]:::step
        S4["4. Design canvas<br/>leo-ui-designer"]:::step
        S5["5. Design canvas review<br/>leo-ui-designer-reviewer"]:::step
        S6["6. Design prototype<br/>leo-ui-designer-prototype-builder"]:::step
        S7["7. Design prototype review<br/>leo-ui-designer-prototype-reviewer"]:::step
        S8["8. Code<br/>leo-eng"]:::step
        S9["9. Code review<br/>leo-eng-reviewer"]:::step
        S10["10. Ship gate<br/>QA → platform"]:::step
    end

    M[("Manager<br/>leo-pm +<br/>flow-coordination<br/>skill")]:::mgr

    M -->|scrive brief| S1
    S1 -->|report + artifact| S2
    S2 -->|report + artifact| S3
    S3 -->|report + artifact| S4
    S4 -->|report + artifact| S5
    S5 -->|report + artifact| S6
    S6 -->|report + artifact| S7
    S7 -->|report + artifact| S8
    S8 -->|report + artifact| S9
    S9 -->|report + artifact| S10

    M -.->|raccoglie report| S1
    M -.->|raccoglie report| S2
    M -.->|raccoglie report| S3
    M -.->|raccoglie report| S4
    M -.->|raccoglie report| S5
    M -.->|raccoglie report| S6
    M -.->|raccoglie report| S7
    M -.->|raccoglie report| S8
    M -.->|raccoglie report| S9
    M -.->|raccoglie report| S10

    classDef step fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef mgr fill:#7b1fa2,stroke:#4a148c,stroke-width:3px
```

I ruoli non si conoscono: si citano solo con alias di intento e riportano soltanto al tech lead, senza passaggi diretti tra loro.

| Ruolo | Fa | Skill |
|---|---|---|
| PM | Idee, PRD, contesto di prodotto, tracker | 6 |
| Revisione PM | Qualità dei PRD, P0-P3 | 1 |
| Designer | Canvas, prototipi, percorsi utente, animazioni, UX | 6 |
| Revisore design | Critica, punteggi, pronto? | 1 |
| Prototipi | Builder + revisore prototipi interattivi | condivise |
| Ingegnere | Backend e frontend | 15 |
| Revisore eng | Convenzioni, velocità caricamento | 2 |

## Flussi

### Dall'idea al tracker

1. Il PM scrive una pagina PRD con una scheda delle decisioni.
2. Facoltativamente, i prototipi vanno al voto.
3. Il PM trasforma il PRD in milestone e issue.
4. La revisione PM valuta il risultato.

### Dal design al codice

1. Il designer scrive una specifica canvas o un percorso utente.
2. Il revisore design la verifica.
3. L'ingegnere la implementa partendo dalla specifica ed eseguendo i controlli mirati.
4. Il revisore eng verifica il diff rispetto alle convenzioni, e QA approva.

## Dove sta il codice

- `plugins/leo-agentic-manager-product/agents/`
- `plugins/leo-agentic-manager-product/skills/`
