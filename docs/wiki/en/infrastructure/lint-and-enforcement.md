# Lint and enforcement

Le regole che una macchina può controllare diventano regole di lint con fixture che devono e non devono corrispondere, e una mappa generata lega ogni regola di lint e hook alla competenza che enuncia la stessa regola in prosa.

```mermaid
flowchart TD
    SKILL["Regola enunciata in una competenza"] -->|la competenza di enforcement propone| GRIT["Regola Grit e fixture"]
    GRIT --> MAP["Mappa di enforcement"]
    HOOKS["Cablaggio hook"] --> MAP
    MAP -->|controllato| TEST["Suite di test"]
```

- 72 regole, scritte in GritQL per il linter Biome, un file ciascuna
- nella repo di destinazione sono estese per percorso negli override di Biome, così i test UI, i file non test e i file di token possono essere esentati
- la mappa segna ogni regola come enunciata in una competenza, solo-lint o solo-hook
- la mappa è generata da `scripts/leo-enforcement-map.py` e non modificata a mano; il suo modalità `--check` fallisce quando una regola non ha voce, quando una competenza non contiene più la frase chiave di una regola, o quando il file è obsoleto
