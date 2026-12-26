---
name: support-inbox-port
description: "Use when a skill needs the repo's support inbox (conversations and help-center articles) and must not name a vendor: this is the support inbox port, it defines the operations and picks the adapter by the repo's `Support inbox` key."
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: support-inbox
      reason: Requires support-inbox dependency port
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Support inbox port

A vendor-neutral set of operations on the repo's support inbox. Callers say "the `support-inbox` dependency" and use the operation names below; the adapter for the repo's `Support inbox` binds them to one product's tools.

## Operations
| Operation | Kind | What it does |
|---|---|---|
| search-conversations | read | conversations matching a query |
| get-conversation | read | one conversation with its parts |
| list-articles | read | help-center articles |
| search-articles | read | articles matching a query |
| get-article | read | one article |
| create-article | write | create an article |
| update-article | write | update an article |

Writes change state in the outside tool and always prompt; never pre-approve them. The one unprompted write a job may declare is an internal note, never seen by the customer (the inbox triage draft replies). If the harness still prompts and the prompt is refused or unanswered, the draft stays on the tracker and the run goes on.

## Choosing the adapter
Read the repo's `Support inbox` key straight from its vocabulary (the `Repo values` section of CLAUDE.md); no other plugin is needed.

| `Support inbox` value | Adapter |
|---|---|
| Intercom | risolto dal registry (the registry table at the plugin root, `registry.md`) |

Unset or not listed: ask once (ask-user) and suggest saving the answer under `Support inbox`. With no adapter, say this access is unavailable and work from the data the user pastes.
