# Policy e meccanismo

ogni skill separa le regole in `SKILL.md` dai comandi, flag e script in `references/` e `scripts/`

```mermaid
flowchart TD
    skill["SKILL.md: regole e contratto"] --> refs["references/: comandi in ordine"]
    skill --> scripts["scripts/: codice testabile"]
    scripts --> evals["eval/: controlli di sintassi e comportamento"]
```

- una regola e il comando che la applica non stanno mai nello stesso file
- i tipi di skill sono regole, procedure e audit, ognuno con uno scheletro fisso
- uno script fallisce in modo evidente con un codice di uscita
- i `SKILL.md` restano intorno alle 100 righe e sotto i 9,5 KB
- una skill non nomina mai la skill di un altro plugin, usa parole semplici

## Contratto machine-readable (frontmatter capabilities)

Ogni `SKILL.md` include un blocco `capabilities` nel frontmatter che l'orchestrator legge (non la prosa) per validare i precondizioni prima di inviare una competenza, passare input strutturati tra i passi del workflow e parsare l'output strutturato.

## Livelli di plugin

| Livello | Prefix | Scopo |
|---|---|---|
| Domain | `leo-domain-*` | Competenze orchestrabili core — capacità atomiche che i use case compongono |
| Application | `leo-application` | Workflow di use case che orchestra competenze domain; tutte le skill nominate `leo-use-case-*` |
| Infra | `leo-infra-*` | Plumbing di adattamento cross-repo — adattatori, amministrazione, guard, souls |
