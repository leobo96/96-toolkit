# Team di prodotto

Il team di prodotto è dove le funzionalità vengono decise e costruite. Il PM trasforma un'idea in una decisione scritta e in lavoro sul tracker. Il designer specifica schermate, flussi e animazioni su un canvas, mai in codice di produzione. L'ingegnere implementa codice backend e frontend secondo le convenzioni del repo. Ognuno ha un revisore che sorveglia il lavoro senza essere un passaggio successivo. Non c'è un'unica facciata: l'interfaccia è l'agente del sotto-ruolo, e tutti riportano al tech lead.

Il product flow del manager-product segue dieci passi, ciascuno con brief in input e report + artifact in output:

```mermaid
flowchart LR
    subgraph Flow ["Product flow — brief in, report + artifact out"]
        S1["1. Specs<br/>leo-pm<br/>idea / bugfix → PRD"]:::step
        S2["2. Specs review<br/>leo-pm-reviewer<br/>PRD → audit report"]:::step
        S3["3. Visual-design completeness<br/>leo-design-reviewer<br/>PRD → completeness verdict"]:::step
        S4["4. Design canvas<br/>leo-design<br/>PRD → canvas spec"]:::step
        S5["5. Design canvas review<br/>leo-design-reviewer<br/>canvas → audit report"]:::step
        S6["6. Design prototype<br/>leo-design-prototype-builder<br/>canvas → artifact + ledger"]:::step
        S7["7. Design prototype review<br/>leo-design-prototype-reviewer<br/>artifact → usability scores"]:::step
        S8["8. Code<br/>leo-eng<br/>canvas → implemented code"]:::step
        S9["9. Code review<br/>leo-eng-reviewer<br/>diff → convention + speed findings"]:::step
        S10["10. Ship gate<br/>QA → platform<br/>verdetto → release"]:::step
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

## Cosa fa

Il team di prodotto è dove le funzionalità vengono decise e costruite. Il PM trasforma un'idea in una decisione scritta e in lavoro sul tracker. Il designer specifica schermate, flussi e animazioni su un canvas, mai in codice di produzione. L'ingegnere implementa codice backend e frontend secondo le convenzioni del repo. Ognuno ha un revisore che sorveglia il lavoro senza essere un passaggio successivo. Non c'è un'unica facciata: l'interfaccia è l'agente del sotto-ruolo, e tutti riportano al tech lead.

## Come è fatto

| Ruolo | Si occupa di | Skill |
|---|---|---|
| PM | Idee, PRD, contesto di prodotto e lavoro sul tracker; mai codice | 6 |
| Revisione PM | Qualità dei PRD, con rilievi classificati da P0 a P3 | 1 |
| Designer | Specifiche canvas, prototipi, percorsi utente, animazioni, regole UX | 6 |
| Revisore design | Critica, punteggi, e se un design è pronto | 1 |
| Prototipi | Builder e revisore di prototipi interattivi, con ledger della meccanica | condivise |
| Ingegnere | Implementazione backend e frontend | 15 |
| Revisore eng | Audit delle convenzioni e velocità di caricamento del frontend | 2 |

Chi chiama un ruolo dichiara un intento, per esempio convention audit o design critique, e l'alias nel registry lo risolve all'agente di quel ruolo. Le skill sono la sua implementazione privata: impersonandolo si carica solo la lane necessaria, spawnandolo il suo preload. Tutti i nomi delle skill iniziano con `leo-agentic-manager-product-` seguito dal ruolo, quindi le skill del PM sono `leo-agentic-manager-product-pm-*` e quelle del designer `leo-agentic-manager-product-design-*`.

I moduli backend seguono DDD e CQRS con iniezione tramite costruttore: aggregati, serializzatori, repository e handler di comandi e query. Lo strato serverless usa Lambda, SST, Hono e DynamoDB, interrogato con query e mai con scan. Il frontend è React 19, TypeScript e Tailwind, con TanStack Query per lo strato API, storie Storybook e regole di routing per TanStack Router e il Pages Router di Next.js.

I ruoli non si conoscono: si citano solo con alias di intento ("il programmatore", "il revisore eng") e riportano soltanto al tech lead, senza passaggi diretti tra loro. Il plugin dipende solo dal registry; le regole di altri collaboratori, come i livelli di test di QA, si raggiungono con alias knowledge, mentre le capability di altri ruoli risolvono ai loro agenti.

Il design di interfaccia resta qui, vicino a ingegneria e PM, mentre fondamenta visive, web design e slide design vivono nella libreria visual e si consumano tramite alias. La revisione di prodotto è la revisione visiva potenziata dalla lente Operate, e quando esiste un prototipo il suo revisore esercita quella stessa revisione sugli stati reali, possedendo l'intero punteggio di usabilità e visivo. Il contesto si inizializza in due strati: il PM possiede PRODUCT.md, la libreria visual possiede DESIGN.md.

Le regole presuppongono alcune piccole utility condivise, come una primitiva per gli importi, una porta per il logger e provider per i test. Il setup le installa da modelli.

## Flussi

### Dall'idea al tracker

1. Il PM scrive, a partire dall'idea, una pagina PRD con una scheda delle decisioni.
2. Facoltativamente, i prototipi vanno al voto.
3. Il PM trasforma il PRD in milestone e issue.
4. La revisione PM valuta il risultato.

### Dal design al codice

1. Il designer scrive una specifica canvas o un percorso utente.
2. Il revisore design la verifica.
3. L'ingegnere la implementa, partendo dalla specifica ed eseguendo i controlli mirati.
4. Il revisore eng verifica il diff rispetto alle convenzioni, e QA approva.

### Un ruolo ha bisogno di un'altra regola

1. L'ingegnere deve scrivere un test e la sua skill dice solo "segui la strategia di test".
2. L'alias knowledge test strategy si risolve nel registry alla skill QA che la definisce, e le sue sezioni sono citabili.
3. Se l'alias non è installato, il test viene scritto con le regole locali e il report segnala il passaggio saltato.

## Dove sta il codice

- `plugins/leo-agentic-manager-product/agents/`: gli otto agenti
- `plugins/leo-agentic-manager-product/skills/`: le skill; lo sweep pre-lancio vive in QA come `leo-agentic-qa-pre-launch-sweep`
- `plugins/leo-agentic-manager-product/evals/`: i casi di attivazione per ogni skill
- `docs/raw_sources/skills.md`: l'elenco delle skill
