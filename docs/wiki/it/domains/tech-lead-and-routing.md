# Tech lead e smistamento

il tech lead è l'agente predefinito di ogni sessione, dimensione e smista ogni modifica

```mermaid
flowchart TD
    req[("Richiesta feature o bugfix")] --> entry[("Entry shell")]
    entry --> pm["Manager product"]
    entry --> lpm["leo-ux-researcher requisiti"]
    entry --> qa["QA"]
    entry --> sec["Sicurezza"]
    qa --> doc[("Doc")]
    sec --> doc
```

- il tech lead decide il tier S, M o L prima che qualcuno scriva codice
- un refuso è tier S, una modifica alla logica backend è almeno tier M
- il tech lead è l'unico chiamante delle porte esterne
- i collaboratori non si conoscono e si risolvono tramite alias nel registry
- i bugfix vanno direttamente a QA, saltando il manager-product
