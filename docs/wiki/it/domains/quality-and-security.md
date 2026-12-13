# Qualità e sicurezza

QA e sicurezza sono due verificatori indipendenti che approvano una modifica prima del rilascio

```mermaid
flowchart TD
    modifica[("Modifica da rilasciare")] --> qa["QA gate: bloccante"]
    qa --> sec["Sicurezza: consultivo dopo QA"]
    sec --> tl["Tech lead verifica entrambi i verdetti"]
    tl --> release[("Rilascio")]
```

- QA ha sette skill chiamate `leo-qa-`, sicurezza due chiamate `leo-security-`
- l'approvazione QA blocca il rilascio, quella di sicurezza è consultiva
- nessuno dei due moduli conosce il team di prodotto
- il CI failure fixer diagnosi i job falliti e corregge solo errori nuovi
- lo sweep pre-lancio copre accessibilità, prestazioni, mobile e stati
