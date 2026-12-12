# Modello organizzativo

I quindici plugin riproducono una piccola software house a stella. I chart sotto spiegano chi fa cosa; le parole servono a spiegarli.

```mermaid
flowchart TB
    subgraph T0 ["Tier 0 — Tech Lead / Entry Shell"]
        E[("leo-agentic-manager-entry<br/>sizes & routes<br/>only outside-system caller")]:::t0
    end

    subgraph T1 ["Tier 1 — Libraries & Enforced"]
        S[("leo-repo-shared<br/>handoff, team messages, slides")]:::t1
        LIB[("leo-agentic-librarian<br/>docs governance, wiki curation<br/>builder + reviewer")]:::t1
        G[("leo-repo-guardians<br/>hooks, guards, Biome lint")]:::t1
    end

    subgraph T3P ["Tier 3 — Product Team (via lead)"]
        PM[("leo-pm<br/>idea → PRD → tracker")]:::t3
        D[("leo-design<br/>canvas, motion, prototype")]:::t3
        C[("leo-eng<br/>backend & frontend code")]:::t3
    end

    subgraph T3I ["Tier 3 — Independent pillars"]
        QA[("leo-agentic-qa<br/>QA sign-off gate")]:::t3
        SEC[("leo-agentic-security<br/>security sign-off gate")]:::t3
        PLAT[("leo-agentic-platform<br/>CI/CD, ship, promote")]:::t3
        OPS[("leo-repo-prod-ops<br/>triage, support ops")]:::t3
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

## Cosa fa

Quando chiedi una modifica a un agente, non fa tutto da solo. Si comporta come un'azienda con dei ruoli. Un tech lead decide quanto è grande la modifica e chi deve farla. Un team di prodotto trasforma le idee in specifiche, design e codice. Verificatori indipendenti approvano prima di qualsiasi rilascio. Ogni ruolo ha un solo compito e un insieme fisso di skill, così un revisore non valuta mai il proprio lavoro e un designer non scrive mai codice di produzione.

Una regola dà forma a tutto il resto: **i collaboratori non si conoscono tra loro.** Il PM non manda lavoro al designer, un revisore non manda correzioni al programmatore, e il plugin della piattaforma non sa che esiste una skill di QA. Ogni ruolo conosce solo il proprio plugin e le regole condivise, e riporta al tech lead, che decide chi agisce dopo. La sessione stessa è accolta dal guscio `leo-agentic-manager-entry` (entry shell, Tier 0): tiene strumenti e permessi, dimensiona e smista, ed è l'unico chiamante delle porte esterne.

## Come è fatto

Ogni plugin è un modulo di uno di tre tipi. Nei moduli ruolo l'agente è l'interfaccia: chi chiama dichiara un intento, per esempio "quality gate", e l'alias nel registry lo risolve all'agente del ruolo, mai a una sua skill. Le skill sono l'implementazione privata del ruolo, raggiunte attraverso le lane che il suo agent file dichiara. Nei moduli libreria non c'è nessuna facciata agente: l'interfaccia è la skill, la porta o il comando che l'alias nomina.

La stessa interfaccia di ruolo ha due trasporti. Impersonare è il default: il tech lead risolve l'intento nel registry, carica solo la skill della lane più quelle sempre attive del ruolo, adotta il suo contratto e chiude con il suo report. Spawnare un subagent è l'eccezione motivata, solo per indipendenza, parallelismo reale, protezione del contesto o restrizioni di tool che l'harness deve imporre. Un revisore o un gate non è mai impersonato dalla sessione che ha prodotto il lavoro che giudica.

## Flussi

### Una funzionalità o un bugfix dall'idea al rilascio

Il flusso dell'entry è guidato dal use case: una nuova feature **o un bugfix** viene instradata al manager-product (leo-pm + skill di coordinamento del flusso), che esegue il product flow. Poi vengono QA, sicurezza e documentazione — ciascuno un pilastro indipendente di Tier 3 che riporta al tech lead.

```mermaid
flowchart TD
    REQ[("Richiesta<br/>nuova feature<br/>o bugfix")]:::req
    E[("Entry shell<br/>leo-agentic-manager-entry<br/>Tier 0 — dimensiona e smista")]:::entry

    subgraph RouteTo ["Instrada a"]
        MP[("manager-product<br/>leo-pm + flow-coordination")]:::route
        QA[("QA<br/>leo-agentic-qa<br/>gate di approvazione")]:::route
        SEC[("Sicurezza<br/>leo-agentic-security<br/>gate di approvazione")]:::route
        DOC[("Documentazione<br/>leo-agentic-librarian<br/>builder/reviewer")]:::route
    end

    REQ -->|dimensionata S/M/L| E
    E -->|nuova feature o bugfix| MP
    MP -->|dopo specs-review...| QA
    MP -->|dopo coder-review| SEC
    QA -->|verdetto| DOC
    SEC -->|verdetto| DOC

    classDef req fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef entry fill:#7b1fa2,stroke:#4a148c,stroke-width:3px
    classDef route fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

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

Ogni passo è una funzione: brief in, report + artifact out. Il manager possiede il flusso, instrada ogni passo al suo ruolo e non esegue mai il lavoro del passo stesso. I bugfix entrano al passo 1 (specs) esattamente come le nuove feature: il manager dimensiona il bugfix, scrive il brief e lo instrada attraverso lo stesso flusso.

I bugfix triviali possono collassare i passi 4–7 (nessun prototipo necessario), ma è il manager a deciderlo, non il ruolo.

**Brief contract** (ogni passo riceve prima di aprirsi): Intent, Goal, Inputs (artifact del passo precedente per riferimento), Constraints, Acceptance, Outside data, Transport and tier. Manca goal o artifact di input dove il passo ne ha bisogno: restituisci `blocked` nominando il campo mancante.

**Report contract** (ogni passo restituisce alla chiusura): Outcome, Artifact, Changed, Checks, Unverified, Outside requests, Open needs.

**Responsabilità del manager:** dimensionare e instradare, scrivere i brief, raccogliere i report, zero peer-to-peer (i ruoli non si chiamano tra loro; ogni handoff passa attraverso il manager), non eseguire mai il lavoro.

**Indipendenza:** i passi di revisione (specs-review, design-canvas-review, design-prototype-review, coder-review) sono spawnati o in sessione fresca, mai impersonati dalla sessione che ha prodotto il lavoro che giudicano. Il manager li dispatcha con motivazione dichiarata.

## Dove sta il codice

- `plugins/leo-agentic-manager-entry/agents/leo-agentic-manager-entry.md`: entry shell e tech lead, smistamento, tier, budget, unico chiamante delle porte esterne
- `plugins/leo-repo-management/skills/leo-repo-management-assign-issue/`: assegnazione delle issue
- `plugins/leo-repo-management/skills/leo-repo-management-routing/`: routing e tier
- `plugins/leo-agentic-manager-product/agents/`: gli agenti di prodotto
- `plugins/leo-agentic-manager-product/skills/leo-agentic-manager-product-flow-coordination/`: skill di coordinamento del flusso
- `plugins/leo-agentic-librarian/agents/`: builder e reviewer del librarian
- `plugins/leo-agentic-librarian/skills/`: skill di curatela wiki e governance docs
- `ARCHITECTURE.md`, sezioni "Org model", "Product flow" e "Entry flow"
