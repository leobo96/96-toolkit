# leo-agent-plugins

questo wiki descrive i sedici plugin di leo-agent-plugins, il modello organizzativo a ruoli e i domini che li gestiscono

```mermaid
flowchart LR
    wiki[("Wiki IT")] --> concetti[("Concetti")]
    wiki --> domini[("Domini")]
    wiki --> infrastruttura[("Infrastruttura")]
    concetti --> org["Modello organizzativo"]
    concetti --> voc["Vocabolario del repo"]
    domini --> tl["Tech lead e smistamento"]
    domini --> pt["Team di prodotto"]
    infrastruttura --> gh["Hook di guardia"]
    infrastruttura --> setup["Setup e prerequisiti"]
```

- i sedici plugin fanno lavorare un agente di programmazione come una piccola software house
- il tech lead dimensiona e smista ogni modifica, poi il team di prodotto la costruisce
- i verificatori indipendenti approvano il rilascio prima che il codice vada in produzione
- ogni skill parla per concetti e ogni repo fornisce i propri valori
- gli hook bloccano gli errori troppo costosi per affidarli alla memoria
