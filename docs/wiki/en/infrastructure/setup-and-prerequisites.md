# Setup, settings and prerequisites

Uno strumento di setup prepara una repo per i plugin. Compila il vocabolario, installa le utilità condivise che le regole danno per scontate, installa e abilita i plugin, riporta sulla mappa delle funzionalità e controlla il cablaggio degli hook.

```mermaid
flowchart TD
    VOCAB[("Vocabolario: chiavi calde<br/>nel file di istruzioni,<br/>il resto in .claude/repo-values.json")]
    PREREQ[("Prerequisiti: utilità,<br/>guard test, test double,<br/>config da template, .claude/prereqs.json")]
    PLUGINS[("Plugin: installazione<br/>utente di ogni plugin,<br/>abilitati in settings.local.json")]
    FEATURE[("Mappa funzionalità: reporta<br/>se esiste, un agente la costruisce")]
    HOOK[("Controllo hook: conferma<br/>che ogni guard è registrato<br/>e nessuno è cablato due volte")]

    SETUP[("Setup: python3 scripts/setup/leo-setup.py")] --> VOCAB
    SETUP --> PREREQ
    SETUP --> PLUGINS
    SETUP --> FEATURE
    SETUP --> HOOK
```

- rifiuta di scrivere finché una chiave del vocabolario è vuota; è sicuro eseguirlo più volte
- le persone usano la schermata interattiva; gli agenti usano i sottocomandi `scan` e `apply` con flag; `scan` non scrive nulla
- un installatore di impostazioni separato unisce un template nel `~/.claude/settings.json` dell'utente, facendo del tech lead l'agente predefinito; fa un backup prima e scrive in modo atomico
- con `--hooks` registra anche gli hook guard
