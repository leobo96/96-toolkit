# Product ops

product ops smista errori di produzione, verdetti Dependabot, hotfix e articoli del centro assistenza

```mermaid
flowchart TD
    errore[("Errore in produzione")] --> triage["Smistamento per impatto"]
    triage --> pr[("PR ombrello con sotto-PR")]
    pr --> qa["QA approva"]
    qa --> release[("Rilascio o hotfix")]
```

- sei skill chiamate `leo-application-prod-ops-` più il compito, senza file agente separato
- gli errori si ordinano per impatto su utenti e ricavi
- ogni PR di Dependabot riceve un verdetto: pronta, da sistemare o bloccata
- un hotfix esce dal branch base e viene riportato con un back-port
- monitor errori, casella di supporto e analytics arrivano dalle chiavi del vocabolario
