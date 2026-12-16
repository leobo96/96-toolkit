# Quality and security

Due verificatori indipendenti al di fuori del team prodotto controllano un cambiamento prima che venga spedito. Il sì di QA blocca la spedizione; il sì di sicurezza è consultivo e arriva dopo QA per i cambiamenti rilevanti per la sicurezza.

```mermaid
flowchart TD
    BUILD[("Il team prodotto<br/>produce il cambiamento")] --> QA["QA: indipendente,<br/>blocca la spedizione"]
    QA -->|se rilevante per sicurezza| SEC["Sicurezza: consultivo,<br/>dopo QA"]
    SEC --> LEAD["Tech lead controlla<br/>entrambi i verdetti"]
    LEAD --> PLAT["Platform spedisce"]
```

- QA verifica che il cambiamento sia testato, verificato e releasabile; possiede anche come si scrivono i test e come si ripara il CI che fallisce
- sicurezza controlla chi possiede ogni record, dati personali nei log, intestazioni, dipendenze e segreti
- entrambi sono moduli di ruolo separati che dipendono solo dal registro: nessuno conosce il team prodotto
- la stesura di codice sicuro è compito dell'ingegnere; la verifica è compito di sicurezza
- prima di spedire un cambiamento di livello M o L: QA firma, poi sicurezza se rilevante, poi il tech lead controlla entrambi i verdetti
