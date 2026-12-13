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
