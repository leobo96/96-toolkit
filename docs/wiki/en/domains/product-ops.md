# Product ops

Il maintainer tiene il prodotto live in salute: classifica gli errori in produzione, dà un verdetto alle PR di Dependabot, gestisce hotfix e scrive articoli del centro assistenza.

```mermaid
flowchart TD
    TRIAGE[("Errore di produzione<br/>classificato per impatto")] --> ROOT["Analisi causa principale"]
    ROOT --> UMBRELLA["PR ombrello con una sub-PR per fix"]
    UMBRELLA --> QA["QA firma"]
    QA --> SHIP["Spedisce"]
    SHIP --> HOTFIX["Se non può aspettare: hotfix su ramo base<br/>poi back-port"]
```

- classifica gli errori di produzione per impatto su utenti e ricavi
- dà un verdetto a ogni PR di aggiornamento dipendenze: pronto, richiede lavoro o bloccato
- scrive articoli di supporto dalle conversazioni risolte, così l'agente AI dell'inbox di supporto può rispondere ai ticket ricorrenti
- monitor, inbox di supporto e strumento di analisi vengono dal vocabolario: le competenze non nominano nessun fornitore
- agisce sui rapporti di salute della codebase di DevEx
