# DevEx

DevEx migliora gli agenti stessi e la salute della codebase: trasforma i commenti delle revisioni in regole, trova regole che un linter può applicare, riunisce raccolte di regole in competenze, accorcia il testo e controlla le sessioni per le domande che l'agente dovrebbe smettere di fare.

```mermaid
flowchart TD
    REVIEW[("Commento di revisione")] -->|diventa regola| SKILL["Competenza di destinazione"]
    SKILL -->|verifica genericità| REPO["Ogni repo"]
    SKILL -->|se controllabile da macchina| LINT["Regola di lint o hook"]
    DEVEX["Agente DevEx: modifica"] --> REVIEWER["Revisore DevEx: solo lettura, cerca residui"]
```

- otto competenze chiamate `leo-dev-ex-` più il lavoro: aggiungi competenze, trova opportunità di enforcement, refactor policy/exec, taglia testo, audit prompt, alias comando-competenza, salute monorepo, pulizia declutter, audit analytics tracking
- l'agente DevEx modifica; il revisore DevEx legge solo, cercando residui o istanze mascherate dopo una riscrittura massiva
- un commento di revisione diventa una regola in modalità singola-regola, con dry run, senza mai fare commit
- se una macchina può controllare la regola, la competenza di enforcement propone una regola di lint
