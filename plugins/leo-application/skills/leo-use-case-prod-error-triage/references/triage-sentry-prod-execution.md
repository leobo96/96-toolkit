# Triage sentry prod execution

Command mechanics behind the `leo-use-case-prod-error-triage` policy. `SKILL.md` carries the guard rails and output format; this file carries the exact shell invocations referenced in those rules.

## "Live in prod" check

```bash
git merge-base --is-ancestor <sha> origin/<release>
```

and a green production deploy run for that SHA (`Release deploy checks`). A merge to `<base>` alone is not enough.

## Also covers

- **Triage error-monitoring issues:** When listing and categorizing unresolved error-monitoring issues: read `references/triage-errors.md`.
- **Error-monitoring tool specifics:** When the triage needs the tool's query and field details: read the triage notes of the `error-monitor` dependency's adapter (load it first).
