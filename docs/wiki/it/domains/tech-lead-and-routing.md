# Tech lead e smistamento

Il tech lead è l'agente predefinito di ogni sessione. Tiene strumenti e permessi, dimensiona ogni modifica come tier S, M o L, la pianifica, la smista al ruolo giusto, coordina revisione e QA, ed è l'unico chiamante delle porte esterne.

Il flusso dell'entry è guidato dal use case: il tech lead è il manager-product. Per una nuova feature delega la raccolta requisiti a leo-pm (intervista), poi instrada l'artefatto a QA, sicurezza e documentazione. Un bugfix invece va direttamente a QA, saltando il manager-product.

```mermaid
flowchart TD
    REQ[("Richiesta<br/>feature<br/>o bugfix")]:::req
    E[("Entry Shell")]:::entry

    subgraph RouteTo ["Instrada a"]
        direction TB
        MP[("Manager<br/>Product")]:::route
        LPM[("leo-pm<br/>requisiti<br/>solo intervista")]:::route
        QA[("QA")]:::route
        SEC[("Security")]:::route
        DOC[("Doc")]:::route
    end

    REQ -->|dimensionata S/M/L| E
    E -->|nuova feature| MP
    MP -->|requisiti via intervista| LPM
    LPM -->|PRD + lavoro tracker| E
    E -->|bugfix → QA| QA
    QA -->|verdetto| DOC
    SEC -->|verdetto| DOC

    classDef req fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef entry fill:#7b1fa2,stroke:#4a148c,stroke-width:3px
    classDef route fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

## Cosa fa

Quando chiedi una modifica, il tech lead decide quanta cerimonia merita prima che qualcuno scriva codice. Un refuso richiede un piano di una riga e una modifica diretta. Una modifica circoscritta richiede un piano breve, un'implementazione e una revisione. Una funzionalità richiede un brainstorming, un piano scritto e il tuo via libera esplicito.

Il tier S è al massimo tre file in un modulo, senza nuove astrazioni, dipendenze, schemi o modifiche all'infrastruttura. Qualsiasi modifica alla logica backend, a uno schema o a un handler è almeno tier M. Il tier L è una funzionalità o una questione di design aperta, e viene rilasciato come una PR ombrello con una sotto-PR per ogni attività.

Il tech lead raggiunge direttamente ogni ruolo: PM, designer, ingegnere e i loro revisori, la piattaforma per rilascio e infrastruttura, product ops per lo smistamento, QA e sicurezza per le approvazioni e DevEx per la salute degli agenti. Impersonare è il trasporto di default; spawnare richiede una motivazione dichiarata: indipendenza, parallelismo reale, protezione del contesto o restrizioni di tool da imporre.

I collaboratori non si conoscono: un brief dichiara intenti e precondizioni, e l'alias nel registry li risolve all'agente del ruolo, mai a una sua skill.

## Flussi

### Assegnazione delle issue

1. Dimensiona ogni issue di competenza.
2. Indica esattamente un ruolo responsabile, e perché.
3. Impersona quel ruolo caricando solo la lane necessaria, oppure spawnandolo con una motivazione dichiarata.
4. Scrivi il brief, poi verifica che il lavoro sia completo prima di riportare.

## Dove sta il codice

- `plugins/leo-agentic-manager-entry/agents/leo-agentic-manager-entry.md`
- `plugins/leo-repo-management/skills/leo-repo-management-assign-issue/`
- `plugins/leo-repo-management/skills/leo-repo-management-routing/references/`
