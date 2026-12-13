# DevEx

DevEx migliora le regole degli agenti, la salute del monorepo e le raccolte di regole nelle skill

```mermaid
flowchart TD
    devx["Agente DevEx modifica le regole"] --> revisore["Revisore DevEx legge soltanto"]
    revisore --> skill["Skill e plugin aggiornati"]
    skill --> test["Suite di test verifica"]
```

- il plugin ha otto skill chiamate `leo-dev-ex-` più il compito
- un commento di revisione può diventare una regola nella skill giusta
- il revisore DevEx controlla le modifiche massive in sola lettura
- le skill più generiche servono a ogni repo, quelle legate a un'app restano nel suo repo
- una skill trova regole che un linter o un hook potrebbe applicare
