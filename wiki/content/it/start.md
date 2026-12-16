# Inizia

Aggiungi il marketplace una volta, poi installa solo i plugin che ti servono. Ogni plugin si installa da solo; niente impone l'intero toolkit a un repo.

## 1. Aggiungi il marketplace

```
claude plugin marketplace add leobo96/96-toolkit
```

Da un checkout locale, invece: `claude plugin marketplace add <path-to-this-repo>`. Un marketplace da percorso locale serve il working tree, quindi le modifiche non committate vanno live; non combinarlo con `--plugin-dir` per lo stesso plugin.

## 2. Installa un primo plugin

```
claude plugin install qa@96-toolkit --scope user
```

`qa` è un buon primo install: verifica indipendente, journey walk, il gate di sign-off prima dello ship. Ripeti per plugin, o leggi l'indice e scegli per problema.

## 3. Prerequisito: superpowers

Il plugin `superpowers` è richiesto. Routing, debugging e verifica invocano le sue skill direttamente; qui non ci sono copie di fallback. Installalo insieme al primo plugin 96 Toolkit, o quei passi si fermano e dicono cosa manca.

## A pagamento, owner-only, gratuito

- Un pezzo con l'asterisco dopo il nome è a pagamento. La footnote `* some pieces are paid` è in ogni indice; il marker compare solo dove un pezzo è davvero dichiarato paid.
- `admin` è owner-only: i comandi e le preferenze dell'owner, in indice con la nota `owner` al posto del comando di install. Owner-only non è paid e non usa mai l'asterisco.
- Tutto il resto dell'indice si installa come mostrato.

## Dai vecchi nomi

Marketplace, plugin, skill e agenti hanno perso il vecchio prefisso `leo-` (per esempio `leo-domain-qa` ora è `qa@96-toolkit`). Gli install esistenti non migrano attraverso il rename del marketplace: rimuovi il vecchio marketplace, aggiungi di nuovo questo repo e reinstalla i plugin che usi. I vecchi link della wiki redirigono alle nuove pagine; `scripts/renames.tsv` nel repository registra ogni vecchio nome.

## Fuori da Claude Code

`index.json` alla radice del repository è la proiezione generata e machine-readable del registry: alias, kind dei moduli, skill, comandi e agenti, con i path. Leggilo con `scripts/toolkit.py list|resolve|show`, poi leggi i file `SKILL.md` a cui punta. Gli hook di guard sono cablati per Claude Code; altrove sono documentazione, non enforcement.

## Contribuire

Test, eval e release sono faccende da repository, non da install: vedi `CONTRIBUTING.md` e `tests/run.sh` nel repo.
