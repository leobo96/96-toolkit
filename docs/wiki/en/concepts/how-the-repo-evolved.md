# How the repo evolved

Un plugin personale è diventato sedici plugin basati sui ruoli in poco più di un mese.

```mermaid
flowchart TD
    A[["3 nov — primo commit"]] --> B["Import personale: istruzioni, regole, 171 memorie"]
    B --> C["Audit di copertura: regole mancanti, parziali, coperte"]
    C --> D["30 nov — stress test su 48 competenze: contraddizioni e drift"]
    D --> E["7 dic — plugin per ruolo, organigramma target state"]
    E --> F["8 dic — portabilità dell'harness e wiki"]
    F --> G["9 dic — plugin indipendenti, dizionario delle ridenominazioni"]
```

- un import iniziale ha portato 91 regole, con i dettagli specifici della macchina rimossi
- ogni regola backend e frontend è stata verificata contro le competenze: mancante, parziale o coperta
- lo stress test del 30 novembre ha trovato contraddizioni e drift con le copie più vecchie nella home dell'utente
- il 7 dicembre le competenze sono state raggruppate in sette cluster, poi suddivise in plugin che rispecchiano i ruoli aziendali
- il 9 dicembre i plugin sono diventati indipendenti: ciascuno nomina solo se stesso e dichiara ciò di cui ha bisogno in una competenza di dipendenze
