# Visual design

Il visual design decide come appare una superficie prima che sia costruita: superfici, colore, tipografia, layout e gerarchia. Il suo unico output è `design.md`, un documento di visual design consumabile che una skill di implementazione può costruire — mai codice sorgente.

```mermaid
flowchart TD
    Brief[("Brief<br/>intent, superficie, accettazione")]:::io
    Builder["leo-visual-designer-builder<br/>definisce direzione creativa"]:::role
    DesignMd[("design.md<br/>superfici, colore, tipografia,<br/>layout, gerarchia, casi limite")]:::artifact
    Reviewer["leo-visual-designer-reviewer<br/>audit adversariale, punteggio 0-100"]:::role
    Coder["Skill di implementazione<br/>costruisce da design.md"]:::role

    Brief -->|brief| Builder
    Builder -->|design.md| DesignMd
    DesignMd -->|audit| Reviewer
    Reviewer -->|punteggio + riscontri| Builder
    Reviewer -->|consegna| Coder

    classDef io fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef role fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    classDef artifact fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
```

Il builder possiede il visual design end to end. Definisce la direzione creativa per una superficie e produce `design.md` con sei sezioni, in quest'ordine: superfici, colore, tipografia, layout, gerarchia e casi limite. Ogni output è auditato dal revisore di visual design. Il builder non scrive mai componenti React, classi Tailwind o codice di produzione, e non implementa mai parzialmente: consegna documenti di visual design completi.

Il revisore audita l'output del builder in modo adversariale: assume che il design sia sbagliato finché le prove non dimostrano il contrario. Assegna a `design.md` un punteggio per il sistema di scoring della skill di visual design — un numero visual da 0 a 100, costruito su sei dimensioni (superfici, colore, tipografia, layout, gerarchia, casi limite). Non valuta mai il proprio lavoro né quello di questa sessione, e non revisiona mai CSS, Tailwind, componenti o codice di implementazione — la revisione del codice spetta al revisore di codice.

Le revisioni producono un unico numero visual, 0–100. Ogni dimensione punteggia da 0 a 4 (4 eccellente, 0 assente), con pesi: superfici 20%, colore 25%, tipografia 20%, layout 20%, gerarchia 10%, casi limite 5%. Un riscontro P0 o P1 limita la sua dimensione a 2; un P2 la limita a 3; un P3 non limita mai.

- Qualsiasi P0: punteggio limitato a 59, verdetto **Bloccato**.
- Approva con modifiche: nessun P0, ma qualsiasi P1, o punteggio sotto 85.
- Spedisci: nessun P0 o P1 e punteggio almeno 85.

Bande: 90–100 eccellente, 75–89 buono, 60–74 da rivedere, 0–59 scarso o bloccato.

Se l'utente vuole trasformare il design in componenti, il documento viene consegnato al coder (`leo-agentic-manager-product-eng-react-component-rules` o equivalente). Design e implementazione non vengono mai svolti nello stesso turno a meno che l'utente non lo chieda.

## Dove sta il codice

*Verifica rispetto all'albero live; potrebbe essere obsoleto.*

- `plugins/leo-agentic-visual-designer/skills/leo-agentic-visual-designer/SKILL.md`
- `plugins/leo-agentic-visual-designer/agents/leo-visual-designer-builder.md`
- `plugins/leo-agentic-visual-designer/agents/leo-visual-designer-reviewer.md`
