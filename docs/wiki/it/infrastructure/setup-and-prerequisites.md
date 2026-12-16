# Setup, impostazioni e prerequisiti

un unico strumento di setup prepara un repo: vocabolario, prerequisiti, plugin, hook e stato della mappa delle funzionalità

```mermaid
flowchart TD
    setup["leo-setup.py"] --> vocab["Vocabolario"]
    setup --> prereq["Prerequisiti e utility"]
    prereq --> plugin["Plugin installati e abilitati"]
    plugin --> hook["Controllo degli hook"]
    hook --> feature["Stato mappa funzionalità"]
```

- `python3 scripts/setup/leo-setup.py` avvia la schermata interattiva
- gli agenti usano i sottocomandi `scan` e `apply`, `scan` non scrive nulla
- il setup si rifiuta di scrivere finché una chiave del vocabolario è vuota
- l'installatore delle impostazioni unisce un modello a `~/.claude/settings.json`
- con `--hooks` registra anche gli hook di guardia sulle impostazioni dell'utente
