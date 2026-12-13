# Lint e applicazione delle regole

le regole meccaniche diventano regole lint Grit con fixture, tenute sincronizzate da una mappa generata

```mermaid
flowchart TD
    skill["Regola enunciata in una skill"] --> grit["Regola Grit e fixture"]
    grit --> map["Mappa dell'applicazione"]
    hooks["Collegamento degli hook"] --> map
    map --> test["Suite di test"]
```

- 72 regole scritte in GritQL per il linter Biome, un file ciascuna
- la mappa marca ogni regola come enunciata in skill, solo-lint o solo-hook
- `scripts/leo-enforcement-map.py` genera la mappa e non va modificata a mano
- le regole vengono dagli audit di copertura backend e frontend
- il test `--check` fallisce se una regola non ha una voce nella mappa
