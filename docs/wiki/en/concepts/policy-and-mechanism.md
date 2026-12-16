# Policy and mechanism

Ogni competenza tiene le sue regole in un file e i comandi, i flag e gli script in altri, così una modifica allo standard e una modifica agli strumenti non condividono mai la stessa differenza.

```mermaid
flowchart TD
    SKILL["SKILL.md: regole, consenso, contratto di output"] -->|punta a| REFS["references/: comandi in ordine"]
    SKILL -->|punta a| SCRIPTS["scripts/: codice testabile"]
    SKILL -->|frontmatter capabilities| ORCH["orchestrator: inputs/outputs/preconditions/effects"]
    SCRIPTS --> EVALS["eval/: verifiche di sintassi e comportamento"]
```

- una regola e il comando che la implementa non vivono mai nello stesso file
- tre tipi di competenza: regole, procedure e audit, ciascuno con uno scheletro fisso
- se si può scrivere come regola, va in `SKILL.md`; se è un comando, un flag, una query o un id, va in `references/` o `scripts/`
- gli script vivono nella cartella `scripts/` della competenza, così funzionano allo stesso modo in ogni harness
- una competenza resta intorno alle 100 righe e sotto i 9,5 KB; il materiale lungo o condizionale si sposta in `references/`, un livello di profondità

## Machine-readable skill contract (frontmatter capabilities)

Every `SKILL.md` frontmatter includes a `capabilities` block that the orchestrator reads (not prose) to:

1. Validate preconditions before dispatching a skill
2. Pass structured input between workflow steps
3. Parse structured output from each step
4. Determine if the skill writes files, asks the user, or makes outside requests

```yaml
capabilities:
  inputs:
    - name: brief
      type: string
      required: true
      description: "The user's brief or request"
  outputs:
    - name: draft
      type: string
      description: "Draft content"
    - name: handoff
      type: string
      description: "Handoff note for the next step"
  preconditions:
    - skill: leo-copy-reviewing
      reason: "Reviewer must be available to review the draft"
  effects:
    - writes_file: true
      paths:
        - "docs/raw_sources/**"
      reason: "Drafts are written to the site content folder"
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - "Skill completes without error"
      - "Output matches expected format"
    timeout: 60
```

## Workflow contract

Use-case workflows live in `plugins/leo-application/workflows/*.yml`. A workflow is a DAG of skill invocations:

```yaml
name: leo-use-case-triage-inbox
kind: workflow
description: "Triage CI, errors, support and Linear inboxes together"
steps:
  - id: pull-ci
    skill: leo-use-case-triage-inbox
    inputs:
      since: "{{ inputs.since }}"
    outputs:
      - failing_ci
    depends_on: []
  - id: umbrella-issue
    skill: leo-use-case-triage-inbox
    inputs:
      ci_failures: "{{ steps.pull-ci.outputs.failing_ci }}"
    outputs:
      - umbrella_issue_url
    depends_on:
      - pull-ci
timeout: 1800
retries: 2
on_failure: escalate_to_user
idempotency_key: "{{ workflow_id }}:triage-inbox"
```

The orchestrator:
- Reads workflow definitions from `plugins/leo-application/workflows/`
- Resolves skill aliases via `plugins/leo-domain-management/registry.md`
- Reads skill input/output schemas from `SKILL.md` frontmatter `capabilities` block
- Executes steps with `depends_on` gating (parallel where independent)
- Writes `outside_requests` that infra adapters fulfill — roles never call adapters directly

## Admin commands

Admin commands live in `plugins/leo-infra-administration/commands/`. Each is a thin alias of a skill:
- Sets `disable-model-invocation: true`
- Points at the skill that holds the rules
- Keeps its own `eval/` (run by `tests/cases/27`)

The one exception is `auq`, which has no skill and triggers `ask-user` on the pending decision.

## Plugin layers

| Layer | Prefix | Purpose |
|---|---|---|
| Domain | `leo-domain-*` | Core orchestratable skills — atomic capabilities that use cases compose |
| Application | `leo-application` | Use-case workflows that orchestrate domain skills; all skills named `leo-use-case-*` |
| Infra | `leo-infra-*` | Cross-repo adaptation plumbing — adapters, administration, guard, souls |
