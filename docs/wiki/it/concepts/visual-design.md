# Visual design

il visual design produce `design.md`, mai codice, con superfici, colore, tipografia, layout, gerarchia e casi limite

```mermaid
flowchart TD
    brief[("Brief: intent, superficie, accettazione")] --> builder["leo-visual-designer-builder"]
    builder --> design[("design.md")]
    design --> reviewer["leo-visual-designer-reviewer"]
    reviewer --> coder["Skill di implementazione"]
    reviewer -.->|punteggio + riscontri| builder
```

- il builder definisce la direzione creativa e consegna `design.md` con sei sezioni
- il revisore audita in modo adversariale e assegna un punteggio da 0 a 100
- punteggio sotto 85 o qualsiasi P0 blocca la consegna
- design e implementazione non si svolgono nello stesso turno se l'utente non lo chiede
- il revisore non valuta mai CSS, Tailwind o codice di implementazione
