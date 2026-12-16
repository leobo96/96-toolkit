# Platform and release

Il release manager gestisce tutto ciò che sta tra "il codice è revisionato" e "esegue in produzione": gate della PR, verdetti di merge, spedizione, promozione tra rami longevi, back-port, rebase e operazioni di stage.

```mermaid
flowchart TD
    PR["PR pronta"] --> HYGIENE["Gate igiene"]
    HYGIENE --> GATE{"Merge gate"}
    GATE -->|auto-merge| SHIP["Spedisci: squash-merge, pulizia"]
    GATE -->|revisione umana o stop| HUMAN["Chiedi alla persona indicata"]
    SHIP --> BACKPORT["Back-port su integrazione"]
    SHIP --> PROMOTE["Bozza PR di promozione"]
```

- dodici competenze chiamate `leo-platform-` più il lavoro: preflight, gate igiene, merge gate, hotfix, ship, promote, backport, retarget branch, release git flow, migrazione schema persistente, operazioni stage SST, collegamento app satellitare
- legge il modello di ramo del repo dal vocabolario (ramo base, integrazione, release), così le stesse competenze servono un repo con flusso di staging e uno con solo `master`
- QA e sicurezza firmano prima della spedizione per i cambiamenti di livello M e L
- il merge gate dà il verdetto: auto-merge, revisione umana o stop
