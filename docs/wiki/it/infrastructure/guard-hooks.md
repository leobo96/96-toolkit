# Hook di guardia

gli hook registrati sugli eventi di sessione bloccano i comandi rischiosi prima che vengano eseguiti

```mermaid
flowchart TD
    comando[("L'agente esegue un comando")] --> hook["Hook legge il comando"]
    hook -->|consenti| esegui[("Esegui")]
    hook -->|blocca| stop[("Blocco con motivo")]
    hook -->|chiedi| utente[("Conferma all'utente")]
```

- gli script di guardia stanno nel plugin `leo-repo-guardians`
- un hook esce con 0 per consentire, con 2 per bloccare, con JSON per chiedere
- git footguns, force push, merge CI gate e test in watch sono bloccati
- `curl` in produzione e scritture live su Stripe chiedono conferma
- ogni guardia legge i valori del vocabolario e tratta `n/a` come non impostato
