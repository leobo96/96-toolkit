# Guard hook

Gli script della shell registrati su eventi di sessione e strumento bloccano gli errori costosi e chiedono prima di chiamate rischiose, così una regola che non deve mai essere infranta non si affida alla memoria del modello.

```mermaid
flowchart TD
    START[("Sessione inizia")] --> CHECK["Controllo prerequisiti: cosa manca"]
    CMD[("Comando shell")] --> GUARD{"Guarda: permetti,<br/>blocca o chiedi"}
    GUARD -->|permetti| OK["Comando esegue"]
    GUARD -->|blocca| BLOCK["Bloccato con motivo"]
    GUARD -->|chiedi| ASK["L'utente decide"]
    EDIT[("Modifica file")] --> LOCK["Lockfile: chiedi prima di cambiare"]
    EDIT --> POST["Gate post-modifica: crea prerequisito mancante"]
    PUSH[("Dopo push")] --> PRINT["Stampa commit e CI"]
```

- i guard leggono il vocabolario del repo: "ramo protetto" significa i rami base, integrazione e release di questo repo
- se il repo non ne definisce nessuno, tornano a `main` e `master` o restano inattivi
- prima di un comando shell: blocca `git add -A`, `git add .`, `git stash`; forza push; merge CI; rimozione worktree; curl di produzione e pkill; test in modalità watch; comandi AWS e Stripe distruttivi
- intorno alle modifiche di file: blocca prima di cambiare lockfile o migrazioni tracciate; dopo modifica richiede di creare il prerequisito mancante; avvisa se l'edit aggiunge una soppressione di lint
- ogni guard legge un payload JSON su stdin e risponde con codice di uscita 0 per permettere, codice 2 e motivo per bloccare, o un piccolo JSON per chiedere, negare o aggiungere contesto
