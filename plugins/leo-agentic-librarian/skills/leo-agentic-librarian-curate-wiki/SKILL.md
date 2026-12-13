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
        TRM["6. Trim<br/>rimuovi artefatti compilati duplicati"]:::step
    end

    SCP --> GTH
    GTH --> DFY
    DFY --> WRT
    WRT --> RPT
    RPT --> TRM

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
6. **Trim.** Rimuovi gli artefatti compilati duplicati che mirrorano il contenuto markdown: i file `<Wiki directory>/index.html` (ogni lingua) e le cartelle `<Wiki directory>/<code>/js/` con librerie vendor. Il markdown nella `Wiki directory` è l'unica sorgente di verità: il browser lo carica direttamente via fetch, nessun build, nessun artefatto, nessuna duplicazione. Mai modificare a mano un file index.html generato; se esiste, va rimosso.

## Guardrails

- Non inventare fatti; ogni affermazione traccia a una fonte grezza o esterna.
- La sezione what-it-does rimane senza codice; la sezione where-the-code-lives porta sempre il disclaimer.
- Stile presentazione: ogni pagina è una slide (titolo, standfirst, chart Mermaid, 3-5 bullet punti in sentence case). Niente paragrafi lunghi, niente liste con etichette in grassetto, niente trattini em dash, font codice solo per letterali.
- Rivedi tutte le pagine sistematicamente: raccogli, diffai, scrivi e reporta ogni pagina a turno, senza saltare una pagina perché sembra invariata. Dopo tutte le scritture, esegui il trim: rimuovi index.html e le cartelle js/vendor compilati.
- Tieni ogni puntatore dell'index file su una riga.

## Report

**Reports to:** il lead che ha dispatchato. Obbligatorio, sempre: esito prima.

- **Esito:** fatto, parziale o bloccato, contro l'accettazione del brief.
- **Pagine:** ogni pagina scritta o rivista, per percorso.
- **Cambiato:** file prodotti o richiesti.
- **Trimmed:** artefatti compilati rimossi (index.html, cartelle js/vendor), per percorso, o `none`.
- **Controlli:** chart presente in ogni pagina che spiega un concetto, parole che supportano il chart, stile presentazione rispettato (titolo, standfirst, 3-5 bullet, niente paragrafi lunghi), ogni pagina markdown apre, i link risolvono, nessun index.html o cartella js/vendor residuo.
- **Non verificato:** affermazioni non riconducibili a fonti grezze o esterne, o `none`.
- **Richieste esterne:** `none`.
- **Bisogni aperti:** prossima pagina da rivedere, o `none`.

## QA UI (ogni cambio di interfaccia)

Non esiste più un file `index.html` compilato: il wiki si apre direttamente dai file markdown nella `Wiki directory`, caricati via fetch dal browser. Non verificare più l'apertura di `index.html`, il toggle linguistico tra cartelle `index.html`, né il rendering Mermaid in un viewer compilato. Se una modifica tocca template o script di build del viewer, il trim li ha già rimossi; segnala che il viewer non viene più ricostruito.
