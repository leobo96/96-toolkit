# Piattaforma e rilascio

il ruolo di piattaforma gestisce tutto tra il codice rivisto e il rilascio in produzione

```mermaid
flowchart TD
    pr[("PR pronta")] --> hygiene["Controllo di igiene"]
    hygiene --> gate{"Merge gate"}
    gate -->|merge automatico| ship[("Rilascio")]
    gate -->|stop o revisione| umano[("Chiedi alla persona indicata")]
    ship --> backport[("Back-port")]
    ship --> promote[("PR di promozione")]
```

- dodici skill chiamate `leo-platform-` più il compito gestiscono release e promozione
- lo ship gate blocca il merge finché i controlli CI non passano
- il back-port riporta la base nel branch di integrazione dopo uno squash
- i tier M e L richiedono il verdetto del merge gate e l'approvazione QA
- i comandi slash gestiscono rilascio, promozione, back-port e retarget
