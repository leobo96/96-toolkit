# Policy and mechanism

Ogni competenza tiene le sue regole in un file e i comandi, i flag e gli script in altri, così una modifica allo standard e una modifica agli strumenti non condividono mai la stessa differenza.

```mermaid
flowchart TD
    SKILL["SKILL.md: regole, consenso, contratto di output"] -->|punta a| REFS["references/: comandi in ordine"]
    SKILL -->|punta a| SCRIPTS["scripts/: codice testabile"]
    SCRIPTS --> EVALS["eval/: verifiche di sintassi e comportamento"]
```

- una regola e il comando che la implementa non vivono mai nello stesso file
- tre tipi di competenza: regole, procedure e audit, ciascuno con uno scheletro fisso
- se si può scrivere come regola, va in `SKILL.md`; se è un comando, un flag, una query o un id, va in `references/` o `scripts/`
- gli script vivono nella cartella `scripts/` della competenza, così funzionano allo stesso modo in ogni harness
- una competenza resta intorno alle 100 righe e sotto i 9,5 KB; il materiale lungo o condizionale si sposta in `references/`, un livello di profondità
