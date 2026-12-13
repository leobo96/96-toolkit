# Documentazione, wiki e skill condivise

tre plugin sostengono tutti i ruoli: la costituzione, le soft skill e il bibliotecario che cura il wiki

```mermaid
flowchart TD
    prodotto[("Qualsiasi documento")] --> grezzo[("docs/raw_sources")]
    grezzo --> curato[("docs/wiki pagine curate")]
    curato --> viewer[("docs/wiki/index.html")]
    prodotto -.->|bozze| work[(".docs")]
```

- i documenti nascono in `docs/raw_sources` o come bozze in `.docs`
- curate wiki confronta le fonti grezze con le pagine e propone modifiche
- il visualizzatore `index.html` viene ricostruito per aprire il wiki dal disco
- il librarian ha builder e reviewer, nessuno dei due valuta il proprio lavoro
- nessuna conoscenza dipende dal bibliotecario: lui si limita a leggere
