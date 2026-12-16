# Tests, evals and releasing

Un solo comando è l'unico gate: controlla frontmatter, manifest, hook, vocabolario, documenti, regole di lint e ogni eval di competenza. Una release aggiorna la versione in tre punti e aggiunge una voce al changelog.

```mermaid
flowchart TD
    SUITE["bash tests/run.sh"] --> CASES["Un file per sezione da tests/cases/"]
    CASES --> FRONT["Frontmatter e manifest"]
    CASES --> RINOM["Ridenominazioni applicate"]
    CASES --> MERCATO["Mercato e manifest sincroni"]
    CASES --> SKILL["Ogni competenza nell'indice"]
    CASES --> HOME["Una casa per regola core"]
    CASES --> EVALS["Ogni eval di competenza passa"]
    EVALS --> PASS["Suite passa: si può fare push"]
```

- i plugin sono testo, quindi la maggior parte dei bug sono bug di testo: una descrizione che non scatta mai, un riferimento che punta al nulla, due file che discordano, un manifest fuori passo
- evals controllano l'altra metà: che una competenza si carichi quando deve, e resti silenziosa quando non deve
- ogni competenza ha il suo script eval nella cartella `eval/`; controlla frontmatter, riferimenti e sintassi degli script, più un test di comportamento quando la competenza ha script
- una release: aggiorna la versione in `.claude-plugin/plugin.json`, nel `plugin.json` di root e in `.claude-plugin/marketplace.json`; aggiunge una voce a `CHANGELOG.md`; esegue la suite, committa e pusha
