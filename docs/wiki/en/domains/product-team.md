# Product team

The product team is where features are decided and built. The PM turns an idea into a written decision and tracker work. The designer specifies screens, flows and motion on a canvas, never in production code. The engineer implements backend and frontend code to the repo's conventions. Each of them has a reviewer that oversees the work without being a step after it.

The product flow of the manager-product follows ten steps, each with brief in and report + artifact out:

```mermaid
flowchart LR
    subgraph Flow ["Product flow — brief in, report + artifact out"]
        S1["1. Specs<br/>leo-pm"]:::step
        S2["2. Specs review<br/>leo-pm-reviewer"]:::step
        S3["3. Visual-design completeness<br/>leo-design-reviewer"]:::step
        S4["4. Design canvas<br/>leo-design"]:::step
        S5["5. Design canvas review<br/>leo-design-reviewer"]:::step
        S6["6. Design prototype<br/>leo-design-prototype-builder"]:::step
        S7["7. Design prototype review<br/>leo-design-prototype-reviewer"]:::step
        S8["8. Code<br/>leo-eng"]:::step
        S9["9. Code review<br/>leo-eng-reviewer"]:::step
        S10["10. Ship gate<br/>QA → platform"]:::step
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
