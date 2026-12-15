---
name: leo-rebuild-wiki
description: Use when rebuilding the entire wiki from scratch: rewrite every page from raw sources and agent files, then rebuild the viewer index.html so the wiki opens from disk.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
  effects:
    - writes_file: true
      paths:
        - <skill-specific>
      reason: Skill description indicates writing or creating content
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Rebuild wiki

Il chart sotto spiega il flusso; le parole servono a spiegarlo.

```mermaid
flowchart TB
    subgraph Rebuild ["Rebuild wiki — chart prima, parole di supporto"]
        INV["1. Inventory<br/>tutti i .md e index.html"]:::step
        WRT["2. Rewrite<br/>chart prima, parole dopo"]:::step
        LNK["3. Links<br/>#/<path> route per pagina"]:::step
        TRN["4. Translations<br/>en/ copia speculare"]:::step
        BLD["5. Rebuild viewer<br/>index.html da disk"]:::step
        RPT["6. Report<br/>before/after per pagina"]:::step
    end

    INV --> WRT
    WRT --> LNK
    LNK --> TRN
    TRN --> BLD
    BLD --> RPT

    classDef step fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
```

## Cosa fa

Riscrive tutte le pagine del wiki da zero (concetti, domini, infrastruttura, entrambe le lingue, `README.md` e `index.html`). Nessuna pagina è saltata. È una ricostruzione completa, non una curatela di una singola pagina.

Ogni pagina riscritta apre con un diagramma Mermaid che spiega il concetto principale; il testo seguente spiega il diagramma: cosa mostra, perché importa, cosa il lettore deve trattenere.

## Come è fatto

1. **Inventory.** Lista ogni `.md` e `index.html` sotto la wiki. Legge la pagina corrente, le fonti grezze che ne derivano (`docs/raw_sources/`), e il file skill o agent che la possiede.
2. **Rewrite.** Per ogni pagina, scrive un nuovo articolo con un diagramma Mermaid in cima alla sezione che spiega il concetto principale (max ~10 nodi, `flowchart TD` a meno che non sia una catena corta, mai `timeline`). Standfirst di una o due frasi sotto il titolo, senza etichetta. Sentence case. Codice font solo per letterali.
3. **Links.** Ogni link relativo `.md` diventa una rotta `#/<path>` risolta dalla cartella della pagina. I puntatori dell'index file restano su una riga ciascuno.
4. **Translations.** Riscrive la copia inglese in `en/` specchiando le pagine di default, stessa struttura di cartelle e stesso index file.
5. **Rebuild viewer.** Esegue `scripts/leo-build-wiki-viewer.py` sulla directory wiki con la lingua del wiki, incorporando ogni `.md` come JSON così `index.html` si apre da disco. Mai modificare a mano `index.html`.
6. **Report.** Prima e dopo per pagina: quali sezioni sono cambiate, quali pagine aggiunte o rimosse.

## Never

- Non saltare una pagina perché sembra invariata; rivedi tutte sistematicamente.
- Non modificare a mano `index.html`; cambia il template o riesegui lo script di build.
- Non inventare fatti; ogni affermazione traccia a una fonte grezza o esterna.
- Non lasciare una pagina in una sola lingua; ogni pagina ha la sua traduzione.

## Report

**Reports to:** il lead che ha dispatchato. Obbligatorio, sempre: esito prima.

- **Esito:** fatto, parziale o bloccato.
- **Pagine:** ogni pagina riscritta, per percorso.
- **Cambiato:** file prodotti o richiesti.
- **Controlli:** viewer ricostruito, ogni pagina apre, i link risolvono.
- **Non verificato:** affermazioni non riconducibili a fonti grezze o esterne, o `none`.
- **Richieste esterne:** `none`.
- **Bisogni aperti:** prossima pagina da rivedere, o `none`.
