---
name: wiki-guidelines
description: "Use when writing or reviewing any wiki page: charts are the main way to explain concepts, words serve the chart, and every page follows the page-style reference."
user-invocable: false
capabilities:
  inputs:
    - name: action
      type: string
      description: "Operation to perform (e.g., 'read')"
      default: "read"
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Wiki guidelines

Lines guida per scrivere e rivedere ogni pagina del wiki. La regola dominante: **il chart è il modo principale di spiegare un concetto; le parole servono a supportarlo, non a sostituirlo.**

## Chart prima delle parole

Ogni pagina che spiega un flusso, una struttura, un'organizzazione o una relazione deve aprire con un diagramma Mermaid che mostra il concetto. Il testo che segue spiega il diagramma: cosa mostra, perché importa, cosa il lettore deve trattenere.

```mermaid
flowchart TB
    chart[["Chart: spiega il concetto in una vista"]]:::main
    words[["Words: spiegano il chart, non il concetto da sole"]]:::support
    chart -->|main way| words

    classDef main fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef support fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
```

**Regola.** Se un concetto può essere disegnato come flusso, struttura, gerarchia o relazione, il diagramma c'è e il testo lo commenta. Se un concetto non si presta a un diagramma (una lista di valori, un insieme di vincoli), il testo è accettabile ma il diagramma resta la scelta di default.

## Come è fatto

Ogni pagina del wiki segue:

1. **Standfirst.** Il primo paragrafo sotto il titolo è una o due frasi che dicono di cosa parla la pagina e perché al lettore interessa. Senza etichetta (`**TL;DR:**`, `Sommario:`), maiuscola iniziale, punto finale.
2. **Titolo.** Sostantivo semplice in sentence case, senza suffisso tipo `"(plugin)"` o `"Overview of"`.
3. **Chart prima.** Un diagramma Mermaid in cima alla sezione che spiega il concetto principale. Il grafico deve essere **responsive**: deve entrare nella larghezza della pagina su qualsiasi schermo (misura 38rem), senza overflow orizzontale. Regole: al massimo circa 8 nodi per chart, etichette corte con `<br/>` per andare a capo, nessun nodo lungo che esce dalla misura. Preferisci `flowchart TB` su `flowchart LR` (i chart orizzontali sono naturalmente larghi). Usa sottografi (`subgraph`) per raggruppare invece di nodi piatti e larghi. Se un grafico ha più di 8 nodi o supera la larghezza della pagina, dividilo in più chart più piccoli o in sotto-sezioni separate. Ogni chart SVG deve avere `max-width: 100%` tramite il template viewer (già applicato), ma evita di creare chart che richiedono uno scroll orizzontale anche dopo il ridimensionamento.
4. **Paragrafi di supporto.** Scrivi paragrafi. Una lista serve per elementi paralleli che il lettore scansiona; mai un elenco `- **Etichetta:** frase`, che è una tabella o dei paragrafi travestiti.
5. **Codice.** Formatting codice solo per cose che il lettore digita o apre: percorsi, comandi, flag, chiavi di configurazione, letterali. Nomi di ruolo, skill, plugin e prodotto sono testo semplice.
6. **Sentence case.** Ogni intestazione in sentence case. Niente trattini em dash; usa virgola, due punti, parentesi o una frase nuova.
7. **Grassetto.** Al massimo una volta per sezione, per l'unico termine che il lettore non deve perdersi.

## Standard di settore

Struttura, shell e controlli di una pagina seguono `references/industry-standards.md`: una pagina un solo tipo (Diátaxis), sezioni core fisse nello stesso ordine per ogni plugin (Overview, Get started, Guide, Concetti, Reference, Agenti), un gruppo Resources a livello toolkit (FAQ, Troubleshooting, Changelog), e la shell che il lettore si aspetta (ricerca con scorciatoia, sidebar raggruppata, On this page, precedente e successivo, link di modifica, data di aggiornamento, skip link, tema Light, Dark, Auto). Chi costruisce applica la checklist di build; chi rivede applica la checklist di review e i livelli P0-P3 del file. Prima di una riprogettazione, o se il file ha più di sei mesi, rifai l'esplorazione e aggiorna il file: i lettori arrivano dalla ricerca, quindi ogni pagina dice dove si trova.

## Tabelle e diagrammi

- Una tabella merita il suo posto quando le righe condividono tre o più attributi. Non ripetere un valore nella prima colonna; raggruppa le righe sotto un'intestazione o metti il valore condiviso nella frase di introduzione.
- Tieni il testo delle celle abbastanza corto da evitare interruzioni a metà parola; i percorsi lunghi vanno nella prosa sotto la tabella.
- Un diagramma Mermaid mostra un flusso o una struttura, al massimo circa 10 nodi, dall'alto verso il basso (`flowchart TD`) a meno che non sia una catena corta. Dividi uno più grande. Il diagramma deve essere **responsive**: entra nella larghezza della pagina su schermi piccoli, senza overflow orizzontale.

## File indice

L'indice è una pagina di partenza, non una seconda barra laterale: cos'è il repo o il prodotto in due o tre frasi, poi le prime tre pagine da leggere e perché, poi l'ordine di lettura completo da cui la barra laterale è costruita.

## Lingue e cartelle

Ogni lingua del wiki vive nella propria cartella: `docs/wiki/it/` per l'italiano, `docs/wiki/en/` per l'inglese. Ogni cartella lingua ha il proprio `README.md` (indice), le sue sottocartelle (`concepts/`, `domains/`, `infrastructure/`) e il proprio `index.html`.

- Scrivi ogni pagina nella `Wiki language`, intestazioni e etichette dei diagrammi inclusi; percorsi, comandi e nomi di skill restano come sono.
- Segui le convenzioni di copy di quella lingua (per l'italiano, apostrofo ricurvo nella prosa).
- Passa la stessa lingua allo script di build così le etichette del viewer coincidono.
- Una traduzione è una copia speculare sotto `<Wiki directory>/<code>/`: il viewer offre poi il toggle linguistico. Traduci una pagina solo quando chiesto, e tieni entrambe le copie in passo: un cambiamento a una è proposto per l'altra.
- Il file `index.html` di root del wiki reindirizza alla lingua di default (italiano).

## Tema

Il tema del wiki viewer è **chiaro come default**. Non seguire la preferenza di sistema (`prefers-color-scheme`). Il lettore può scegliere il tema scuro tramite il toggle in pagina, ma il default è sempre chiaro.

## Cambiare il template

Le regole derivano dalle regole di writing anti-slop dell'interfaccia copy e dalle regole di design e craft floor della critica di design. Un cambio a `assets/wiki-spa.html` passa una revisione di design in quella skill prima di entrare: nessun P0 e un grado AI slop di B o meglio. Mantieni la faccia di lettura (Source Serif 4, OFL-1.1, incorporato dallo script di build), la misura di 38rem, i target di link di 2rem (2.75rem su touch e schermi stretti), e il caricamento pigro di Mermaid.

## Report

**Reports to:** il lead che ti ha dispatchato. Obbligatorio, sempre: quando il lavoro è fatto riporti con i campi sotto, esito prima; mai finire in silenzio.

- **Esito:** fatto, parziale o bloccato, contro l'accettazione del brief.
- **Pagine:** ogni pagina scritta o rivista, per percorso.
- **Cambiato:** file prodotti o richiesti.
- **Controlli:** chart presente in ogni pagina che spiega un concetto, parole che supportano il chart, viewer ricostruito, ogni pagina apre, i link risolvono.
- **Non verificato:** affermazioni non riconducibili a fonti grezze o esterne, o `none`.
- **Richieste esterne:** `none`.
- **Bisogni aperti:** prossima pagina da rivedere, o `none`.
