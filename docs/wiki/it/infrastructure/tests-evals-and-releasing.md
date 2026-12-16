# Test, eval e rilasci

`bash tests/run.sh` è l'unico controllo di tutte le skill, i manifest, gli hook e le eval prima di un rilascio

```mermaid
flowchart TD
    suite["bash tests/run.sh"] --> casi[("tests/cases/")]
    casi --> evals[("eval di ogni skill")]
    evals --> release["Rilascio: versione in tre punti + changelog"]
```

- la suite verifica frontmatter, manifest, hook, vocabolario, documentazione, lint ed eval
- un binario Biome come primo argomento esegue anche i controlli Grit
- ogni skill ha il suo script di eval in `eval/` e casi di attivazione in `evals/`
- un rilascio aggiorna la versione in `.claude-plugin/plugin.json`, `plugin.json` e `marketplace.json`
- le copie installate si aggiornano solo con una nuova versione
