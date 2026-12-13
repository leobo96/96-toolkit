# Repo vocabulary

Le competenze non nominano mai il ramo, il tracker o i comandi di un repo. Parlano in concetti, e ogni repo definisce i valori una volta.

```mermaid
flowchart TD
    TABLE[("Tabella concetti (leo-shared)")] -->|definisce chiavi| REPO["Un repo"]
    subgraph REPO
        HOT[("Istruzioni, sezione Orchestrator")]
        COLD[(".claude/repo-values.json")]
    end
    SETUP["Script di setup"] -->|compila e verifica| REPO
    REPO --> HOOKS["Hook"]
    REPO --> SKILLS["Competenze e agenti"]
```

- le competenze parlano in concetti, come il ramo base o il comando di typecheck, e ogni repo fornisce il valore
- i valori vivono in due posti: le chiavi calde sotto `## Orchestrator` nel file di istruzioni, il resto in `.claude/repo-values.json`
- se entrambi definiscono una chiave, prevale il file di istruzioni; l'ordine di lettura è `AGENTS.md`, `CLAUDE.md`, `.claude/CLAUDE.md`
- un valore `n/a - <motivo>` significa che il concetto non si applica; i hook lo trattano come non impostato e usano valori di sicurezza predefiniti
- se una competenza incontra una chiave non definita, si ferma, chiede una volta all'utente e salva la risposta nei valori del repo
