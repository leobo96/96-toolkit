# Vocabolario del repo

le skill parlano per concetti e ogni repo definisce il valore di ogni concetto una volta sola

```mermaid
flowchart TD
    tabella[("Tabella concetti in leo-shared")] --> istruzioni["File di istruzioni del repo"]
    istruzioni --> json[(".claude/repo-values.json")]
    json --> lettura["Hook e skill leggono i valori"]
```

- una skill che dicesse "fai il merge in staging" sarebbe sbagliata in un altro repo
- i valori frequenti stanno nel file di istruzioni, il resto in `.claude/repo-values.json`
- `n/a - <reason>` indica che un concetto non si applica a questo repo
- quando una skill trova una chiave non definita, si ferma, chiede una volta e salva
- i valori personali, come un profilo AWS, restano nelle impostazioni personali
