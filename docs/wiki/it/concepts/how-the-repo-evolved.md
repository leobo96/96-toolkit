# Come si è evoluto il repo

la pagina racconta come il repo è passato da un singolo plugin personale a sedici plugin basati sui ruoli

```mermaid
flowchart LR
    nov3[\"3 nov: primo commit\"] --> nov30[\"30 nov: stress test skill\"]
    nov30 --> dic1[\"1 dic: pulizia navigazione\"]
    dic1 --> dic7[\"7 dic: plugin per ruolo\"]
    dic7 --> dic9[\"9 dic: plugin indipendenti\"]
    dic9 --> dic13[\"13 dic: ridenomina PM in product-ux-research\"]
```

- il primo commit risale al 3 novembre 2026 con le istruzioni personali e 171 memorie di feedback
- il 30 novembre uno stress test ha trovato contraddizioni tra skill e copie locali
- il 7 dicembre le skill sono state raggruppate in plugin per ruolo aziendale
- il 9 dicembre i plugin sono diventati indipendenti senza cicli tra moduli
- il 13 dicembre le skill e l'agente PM sono stati rinominati in product-ux-research: `leo-*pm-*` diventa `leo-*product-ux-research-*`, `leo-ux-researcher` diventa `leo-ux-researcher`
- script e tabelle in `scripts/` gestiscono le rinomine di skill, plugin e comandi
