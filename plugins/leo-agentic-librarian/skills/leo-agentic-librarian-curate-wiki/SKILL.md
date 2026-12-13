---
name: leo-agentic-librarian-curate-wiki
description: Use when asked to curate or refresh a repo's LLM wiki from its raw sources, reviewing every page and writing each presentation-style slide directly, then reporting a before and after summary. Paths come from the repo's wiki keys.
disable-model-invocation: true
---

# Curate wiki

Il chart sotto spiega il flusso; le parole servono a spiegarlo.

```mermaid
flowchart TB
    subgraph Curate ["Curate wiki — chart prima, parole di supporto"]
        SCP["1. Scope<br/>rivedi ogni pagina, nessuna saltata"]:::step
        GTH["2. Gather<br/>pagina attuale + fonti grezze"]:::step
        DFY["3. Diff<br/>nuovo, cambiato, contraddetto, obsoleto"]:::step
        WRT["4. Write<br/>chart prima, parole dopo"]:::step
        RPT["5. Report<br/>before/after per pagina"]:::step
        BLD["6. Rebuild viewer<br/>una volta dopo tutte le scritture"]:::step
    end

    SCP --> GTH
    GTH --> DFY
    DFY --> WRT
    WRT --> RPT
    RPT --> BLD

    classDef step fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
```

## Cosa fa

Mantiene il wiki curato della conoscenza in stile presentazione. Su richiesta, nessun passo di approvazione: scrive il cambiamento, poi reporta cosa è cambiato. Annuncia: "Curating the wiki from raw sources." Le chiavi vengono dal vocabolario del repo (dipendenza `repo-vocabulary`): `Wiki directory`, `Wiki index file`, `Wiki raw sources`, `Wiki language`, `Wiki layout`, `Wiki external sources`, `Wiki protected paths`. `Wiki directory` o `Wiki raw sources` non impostati: dice così e si ferma.

Ogni pagina del wiki è una presentazione: apre con un diagramma Mermaid che mostra il concetto, seguito da 3-5 bullet punti di supporto in sentence case. Il testo è sintetico, mai un paragrafo lungo. Niente liste con etichette in grassetto, niente trattini em dash, font codice solo per letterali.

## Layers (do not confuse)

- **Output** (scrive direttamente): la `Wiki directory`, organizzata come percorso di apprendimento guidato per `Wiki layout`, nella `Wiki language`.
- **Raw input** (legge): le `Wiki raw sources`: documenti umani disordinati, sovrapposti, solo-aggiunta.
- **External sources** (legge, mai scrive): le `Wiki external sources` (un grafo del codice che può essere stantio, le regole enforced del repo). Link a una regola, mai ripeterla.
- Non leggere memoria personale o codice sorgente raw (fidati del grafo per i fatti del codice). Non spostare o scrivere le `Wiki protected paths`.

## Page contract

- Ogni pagina è una presentazione, non un articolo: titolo, standfirst (una frase che riassume la slide), poi un diagramma Mermaid, poi 3-5 bullet punti di supporto in sentence case. Niente paragrafi lunghi.
- Le regole di scrittura (niente liste con etichette in grassetto, font codice solo per letterali, sentence case, niente trattini em dash) sono in `references/page-style.md`.
- Una pagina di dominio mette prodotto e ingegneria insieme, in quest'ordine: cosa fa (contesto prodotto, niente codice), come è costruito (chart + bullet, più un diagramma quando chiarisce il flusso), flussi (nome, punto di ingresso, scopo, passaggi con percorsi sorgente), dove vive il codice (pochi percorsi che contano, con disclaimer "verify against the live tree; may be stale").
- Le pagine di concetto sono modelli mentali per slide; le pagine di infrastruttura sono preoccupazioni tecniche per slide.
- Le intestazioni esatte e i nomi delle cartelle sono nel reference `Wiki layout`.

## Process

1. **Scope.** Rivedi ogni pagina del wiki, in ogni cartella di lingua. Lista il wiki e i suoi file index, scansiona le fonti grezze, e per ogni pagina decidi se è corrente, cambiata, contraddetta o obsoleta. Nessuna pagina è saltata; una pagina la cui controparte grezza è cambiata dopo che la pagina è stata curata l'ultima volta è candidata a un diff.
2. **Gather.** Leggi la pagina corrente, i file sorgente grezzi del dominio e i fatti rilevanti delle fonti esterne. Nota l'avviso di stantio del grafo. Per ogni file sorgente grezzo, confronta il suo ultimo commit con quello della pagina per ordine di commit (`leo-agentic-librarian-docs-governance`): una fonte grezza cambiata dopo la pagina è candidata a un diff, e un ordine non determinabile è riportato come "can't tell".
3. **Diff.** Trova cosa è nuovo, cambiato, contraddetto o ora obsoleto. Distilla e deduplica piuttosto che copiare: il wiki è high-signal, non uno specchio.
4. **Write.** Applica le modifiche alle pagine-presentazione e qualsiasi aggiornamento del percorso del file index, nella `Wiki language` e in ogni copia tradotta. Ogni pagina deve rispettare il Page contract: titolo, standfirst, chart Mermaid, 3-5 bullet punti, niente paragrafi lunghi.
5. **Report.** Fornisci un breve riassunto prima e dopo per pagina (quali sezioni sono cambiate) così l'utente può rivedere o ripristinare.
6. **Rebuild viewer.** Dopo ogni scrittura, ricostruisci `<Wiki directory>/index.html` con lo script della skill:
   `python3 plugins/leo-agentic-librarian/skills/leo-agentic-librarian-curate-wiki/scripts/leo-build-wiki-viewer.py "<Wiki directory>" --language "<Wiki language>"`
   (passaggi in `references/wiki-spa.md`): incorpora le pagine così il file si apre da disco, e imposta le etichette del viewer e il tag `lang` alla lingua del wiki. Una copia tradotta sotto `<Wiki directory>/<code>/` aggiunge un toggle linguistico (vedi `references/wiki-spa.md`). Dì all'utente di aprire quel file. Mai modificare a mano il file generato.

## Guardrails

- Non inventare fatti; ogni affermazione traccia a una fonte grezza o esterna.
- La sezione what-it-does rimane senza codice; la sezione where-the-code-lives porta sempre il disclaimer.
- Stile presentazione: ogni pagina è una slide (titolo, standfirst, chart Mermaid, 3-5 bullet punti in sentence case). Niente paragrafi lunghi, niente liste con etichette in grassetto, niente trattini em dash, font codice solo per letterali.
- Rivedi tutte le pagine sistematicamente: raccogli, diffai, scrivi e reporta ogni pagina a turno, senza saltare una pagina perché sembra invariata. Dopo tutte le scritture, ricostruisci il viewer una volta.
- Tieni ogni puntatore dell'index file su una riga.

## Report

**Reports to:** il lead che ha dispatchato. Obbligatorio, sempre: esito prima.

- **Esito:** fatto, parziale o bloccato, contro l'accettazione del brief.
- **Pagine:** ogni pagina scritta o rivista, per percorso.
- **Cambiato:** file prodotti o richiesti.
- **Viewer ricostruito:** `index.html` rigenerato per ogni lingua, o `none`.
- **Controlli:** chart presente in ogni pagina che spiega un concetto, parole che supportano il chart, stile presentazione rispettato (titolo, standfirst, 3-5 bullet, niente paragrafi lunghi), ogni pagina markdown apre, i link risolvono, viewer costruito e `index.html` presente per ogni lingua.
- **Non verificato:** affermazioni non riconducibili a fonti grezze o esterne, o `none`.
- **Richieste esterne:** `none`.
- **Bisogni aperti:** prossima pagina da rivedere, o `none`.

## QA UI (ogni cambio di interfaccia)

A ogni modifica che tocca l'interfaccia del viewer (template `wiki-spa.html`, script di build `leo-build-wiki-viewer.py`, layout CSS, o aggiunta/rimozione di una copia tradotta sotto `<Wiki directory>/<code>/`) verifica la UI **prima di dichiarare il lavoro finito**:

1. Apri `<Wiki directory>/index.html` per ogni lingua (`it` e `en`) nel browser.
2. Verifica che ogni pagina carichi senza rimanere bloccata su "Loading…".
3. Verifica che il toggle linguistico sia presente e che cliccarlo apra l'altra lingua (`./<code>/index.html`).
4. Verifica che i link interni risolvano (nessun link rotto verso pagine markdown o sezioni).
5. Verifica che ogni pagina che spiega un concetto apra con un diagramma Mermaid e che il diagramma si renderizzi (non testo grezzo).
6. Verifica che `lang` e `data-theme` siano corretti per ogni lingua (`lang="it"` / `lang="en"`, `data-theme="light"`).
7. Verifica che il toggle linguistico punti al percorso corretto: da `<lang>/index.html` deve aprire `../<altro-lang>/index.html`, mai `<lang>/<altro-lang>/index.html` (che dà 404).
8. Se un cambio dell'interfaccia rompe uno qualsiasi di questi controlli, riporta `blocked` e non dichiarare il lavoro completato.

Aggiungi l'esito di ogni controllo al report finale.
