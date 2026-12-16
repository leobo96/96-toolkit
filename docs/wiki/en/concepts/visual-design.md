# Visual design

Il visual design decide come appare una superficie prima che venga costruita: superfici, colore, tipografia, layout e gerarchia.

```mermaid
flowchart TD
    BRIEF[("Brief: intenzione, superficie, accettazione")]:::io
    BUILDER["leo-visual-designer-builder<br/>definisce la direzione creativa"]:::role
    DESIGNMD[("design.md: superfici, colore, tipografia,<br/>layout, gerarchia, casi limite")]:::artifact
    REVIEWER["leo-visual-designer-reviewer<br/>audit avversario, punteggio 0-100"]:::role
    CODER["Competenza di implementazione<br/>costruisce da design.md"]:::role

    BRIEF -->|brief| BUILDER
    BUILDER -->|design.md| DESIGNMD
    DESIGNMD -->|audit| REVIEWER
    REVIEWER -->|punteggio + risultati| BUILDER
    REVIEWER -->|consegna| CODER

    classDef io fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef role fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    classDef artifact fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
```

- l'unico output è `design.md`, un documento di visual design consumabile che una competenza di implementazione può costruire: mai codice sorgente
- il builder definisce la direzione creativa e produce `design.md` con sei sezioni, in ordine: superfici, colore, tipografia, layout, gerarchia e casi limite
- il reviewer audita in modo avversario: assume che il design sia sbagliato finché le prove non dimostrano il contrario
- il reviewer assegna un punteggio da 0 a 100 basato su sei dimensioni: superfici 20%, colore 25%, tipografia 20%, layout 20%, gerarchia 10%, casi limite 5%
- design e implementazione non avvengono mai nello stesso turno, a meno che l'utente non lo chieda
