# Docs, wiki and shared skills

Tre plugin a cui ogni ruolo fa affidamento: la costituzione contiene le regole di comportamento sempre attive e il vocabolario del repo, le soft skill contengono gli aiutanti di tutti i giorni, e la bibliotecaria tiene i documenti e questo wiki.

```mermaid
flowchart TD
    PRODUCED[("Qualsiasi documento")]:::produced
    RAW[("docs/raw_sources<br/>committato, solo aggiunte")]:::raw
    WORK[(".docs<br/>bozze ignorate da git")]:::work
    WIKI[("docs/wiki<br/>pagine curate")]:::wiki
    VIEWER[("docs/wiki/index.html")]:::viewer

    PRODUCED --> RAW
    PRODUCED -.->|in corso| WORK
    RAW -->|curato, con approvazione| WIKI
    WIKI --> VIEWER

    classDef produced fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef raw fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef work fill:#ffebee,stroke:#c62828,stroke-width:2px
    classDef wiki fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    classDef viewer fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
```

- nessun sapere dipende dalla bibliotecaria: lei legge solo
- i documenti finiscono in `docs/raw_sources/` (committato) o `.docs/` (work in progress, ignorato da git)
- la curatela del wiki legge le fonti grezze, propone modifiche alle pagine, scrive dopo approvazione e riporta cosa è cambiato
- il viewer viene ricostruito così il wiki si apre da disco
- la bibliotecaria ha due agenti: builder (stende i documenti) e reviewer (controlla contro le regole di governance); nessuno giudica il proprio lavoro
