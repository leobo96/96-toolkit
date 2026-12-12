# Tech lead e smistamento

Il tech lead è l'agente predefinito di ogni sessione. È lo stesso guscio `leo-agentic-manager-entry`: tiene strumenti e permessi, dimensiona ogni modifica come tier S, M o L, la pianifica, la smista al ruolo giusto, coordina revisione e QA, ed è l'unico chiamante delle porte esterne; riporta prima di tutto il risultato.

Il flusso dell'entry è guidato dal use case: una nuova feature viene instradata al manager-product, poi vengono QA, sicurezza e documentazione. Un bugfix invece va direttamente a QA, saltando il manager-product.

```mermaid
flowchart TD
    REQ[("La tua richiesta<br/>nuova feature<br/>o bugfix")]:::req
    E[("Entry shell<br/>leo-agentic-manager-entry<br/>Tier 0 — dimensiona e smista")]:::entry

    subgraph RouteTo ["Instrada a"]
        MP[("manager-product<br/>leo-pm + flow-coordination")]:::route
        QA[("QA<br/>leo-agentic-qa<br/>gate di approvazione")]:::route
        SEC[("Sicurezza<br/>leo-agentic-security<br/>gate di approvazione")]:::route
        DOC[("Documentazione<br/>leo-agentic-librarian<br/>builder/reviewer")]:::route
    end

    REQ -->|dimensionata S/M/L| E
    E -->|nuova feature| MP
    E -->|bugfix → QA| QA
    MP -->|dopo specs-review...| QA
    MP -->|dopo coder-review| SEC
    QA -->|verdetto| DOC
    SEC -->|verdetto| DOC

    classDef req fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef entry fill:#7b1fa2,stroke:#4a148c,stroke-width:3px
    classDef route fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

## Cosa fa

Quando chiedi una modifica, il tech lead decide quanta cerimonia merita prima che qualcuno scriva codice. Un refuso richiede un piano di una riga e una modifica diretta. Una modifica circoscritta richiede un piano breve, un'implementazione e una revisione. Una funzionalità richiede un brainstorming, un piano scritto e il tuo via libera esplicito. Il tech lead chiede anche quanti agenti di supporto vuoi pagare prima di avviarne uno, e non dichiara mai conclusa una modifica senza aver eseguito i controlli del repo.

## Come è fatto

```mermaid
flowchart TD
  ask["La tua richiesta"] --> size{"Dimensionala"}
  size -->|S| direct["Piano di una riga, modifica, controlli mirati"]
  size -->|M| m["Piano in cinque punti, ingegnere, revisore eng"]
  size -->|L| l["Brainstorming, piano scritto, tuo via libera, PR ombrello"]
  m --> qa["Approvazione QA, più sicurezza quando serve"]
  l --> qa
  qa --> ship["La piattaforma rilascia"]
```

Il tier S è al massimo tre file in un modulo, senza nuove astrazioni, dipendenze, schemi o modifiche all'infrastruttura, con la modifica esatta già nota. Qualsiasi modifica alla logica backend, a uno schema o a un handler è almeno tier M. Il tier M è un modulo con un approccio noto. Il tier L è una funzionalità o una questione di design aperta, e viene rilasciato come una PR ombrello con una sotto-PR per ogni attività.

I tier M e L iniziano con un piano in cinque punti: ambito, l'architettura più un'alternativa, il cambiamento di comportamento, i test e come il lavoro si divide in PR. Impersonare un ruolo non richiede budget; prima del primo spawn di qualsiasi tipo, ricerca compresa, scegli un budget: configurazione migliore, prudente, completo, oppure faccio da solo impersonando lane per lane. Una preferenza salvata risponde alla domanda al posto tuo.

Il tech lead raggiunge direttamente ogni ruolo: PM, designer, ingegnere e i loro revisori, la piattaforma per rilascio e infrastruttura, product ops per lo smistamento, QA e sicurezza per le approvazioni e DevEx per la salute degli agenti; il librarian è una libreria e si raggiunge con i suoi alias skill. Impersonare è il trasporto di default, con lane-load; spawnare richiede una motivazione dichiarata: indipendenza, parallelismo reale, protezione del contesto o restrizioni di tool da imporre. Poiché i collaboratori non si conoscono, un brief dichiara intenti e precondizioni, per esempio "il quality gate", e l'alias nel registry li risolve all'agente del ruolo, mai a una sua skill. Ogni brief indica l'obiettivo, i file esatti, i criteri di accettazione e ciò che non deve cambiare, e chiede i file modificati, i controlli eseguiti e i rischi aperti. Gli hook bloccano gli errori tipici, come un `git add` generico, `pkill` o un merge con la CI in corso, così l'agente impara a fare giusto al primo colpo.

## Flussi

### Assegnazione delle issue

1. Dimensiona ogni issue di competenza.
2. Indica esattamente un ruolo responsabile, e perché.
3. Impersona quel ruolo caricando solo la lane necessaria, oppure spawnandolo con una motivazione dichiarata.
4. Scrivi il brief, poi verifica che il lavoro sia completo prima di riportare.

### Scrivere il brief per un collaboratore

1. Il tech lead deve rilasciare una PR di tier M.
2. "Quality gate" e "security gate" si risolvono in `registry.md` agli agenti QA e sicurezza, non alle loro skill di sign-off.
3. I due gate girano in sessione fresca per indipendenza, e i verdetti tornano al tech lead.
4. Solo con i verdetti il tech lead impersona o spawna la piattaforma per il rilascio.

### Integrare l'orchestratore di un repo

Alcuni repo hanno regole di orchestrazione proprie. La skill leo-repo-manager-onboard trova i conflitti tra quelle e le regole personali, chiede come risolverli uno per uno e salva le risposte nella skill del repo.

## Dove sta il codice

- `plugins/leo-agentic-manager-entry/agents/leo-agentic-manager-entry.md`: guscio d'ingresso e tech lead, unico chiamante delle porte esterne
- `plugins/leo-repo-management/skills/leo-repo-management-assign-issue/`: assegnazione delle issue
- `plugins/leo-repo-management/skills/leo-repo-management-routing/references/`: un file per argomento, dai tier a git
- `plugins/leo-agentic-manager-entry/skills/leo-agentic-manager-entry/references/registry.md`: registry degli alias e mappa dei moduli
- `scripts/setup/settings/leo-settings.template.json`: rende il tech lead l'agente predefinito
