# Modello organizzativo

i sedici plugin formano una piccola software house a stella in cui ogni ruolo riporta solo al tech lead

```mermaid
flowchart TD
    req[("Richiesta feature o bugfix")] --> entry[("Entry shell = tech lead")]
    entry --> pm["leo-ux-researcher requisiti"]
    entry --> qa["QA"]
    entry --> sec["Sicurezza"]
    entry --> plat["Piattaforma"]
    qa --> sec
    sec --> plat
```

- i collaboratori non si conoscono tra loro e non si scambiano lavoro direttamente
- ogni handoff passa attraverso il manager-product, ossia l'entry shell
- leo-ux-researcher raccoglie i requisiti con un'intervista e restituisce PRD e lavoro sul tracker
- dopo i requisiti l'artefatto va a QA, poi sicurezza, poi piattaforma per lo ship gate
- i bugfix bypassano il manager-product e vanno direttamente a QA
