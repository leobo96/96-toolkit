# Repo vocabulary

Skills speak in concepts; every repo provides its own values.

A skill that names one company's tracker, branch names or hosts works in exactly one repo. So skills name capabilities — the tracker, the base branch, the error monitor — and each repository declares what those words mean for it, in its own instructions file.

## Ports and adapters

Outside systems are reached through ports: vendor-neutral contracts for the tracker, the support inbox, the error monitor, library docs, analytics. An adapter binds a port to one product. Roles never call adapters directly; they return `outside_requests` in their report, and the orchestrator fulfils them through the bound adapter. Swapping the tracker changes one binding, not every skill that files an issue.

## Vocabulary keys

Repo values resolve from the repo's own declaration: base and long-lived branches, tracker keys, hosts, languages, the ask-user tool, model names per tier. A repo that sets none gets inert fallbacks — guards that cannot know a value do not guess it.

## Why it matters before installing

This is the difference between a toolkit and a pile of prompts. The same `qa` sign-off runs in any repo because the repo-specific words were never baked into the skill. What you install is the concepts; what your repo provides is the values.
