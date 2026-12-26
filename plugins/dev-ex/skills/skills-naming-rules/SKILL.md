---
name: skills-naming-rules
description: Use when adding, renaming, splitting, merging, moving or deleting a skill or a command, so its type, name, home and checks follow one system.
user-invocable: false
---

# Skill naming rules

## Types

Each skill has one type, taken from the table. A skill that fits two rows does two jobs: split it.

| # | The skill is | Name | Example |
|---|---|---|---|
| 1 | an agent's persona | `<agent>-agent-soul` | `billing-agent-soul` |
| 2 | a contract for an outside capability | `<capability>-port` | `payments-port` |
| 3 | one tool's implementation of a port | `<tool>-<capability>` | `acme-payments` |
| 4 | constraints to hold while doing other work | `<topic>-rules` | `money-rules` |
| 5 | one technique with one output | `<noun>-<verb-ing>`, the `-ing` word last | `report-writing` |

Types 2 and 3 live in the plugin that holds the outside capabilities. Names carry no plugin or brand prefix.

## Workflows

A job with several steps that drives a result is a workflow, `workflows/use-case-<name>.yml`, never a skill. Its rules stay in a skill of a type above, named under `depends_on`; that skill links the workflow, so an agent asked for the whole job finds it. `use-case-<name>` anywhere in a skill or agent means that workflow.

## Commands

A command is not a skill type. It is a thin entry in the `admin` plugin, named with a short phrase and no `-ing` word, that runs the `use-case-<command>` workflow. It finds the workflow in its plugin's installed folder (`claude plugin list --json`, `installPath`).

## Checklist for every change to the set of skills

Adding, renaming, splitting, merging, moving or deleting:

1. **Type**: pick the row above, then the name.
2. **Home**: the plugin of the capability (`skills-organization-adding`).
3. **Workflow**: no `use-case-` skill; every workflow is linked from a command, a skill or another workflow.
4. **References**: registry alias, modules list, agent skill lists, docs pages. Every renamed skill gets a row in `scripts/renames.tsv`: mode `word` when the old name is gone everywhere, `ref` when a command or plain prose still uses it.
5. **Pending names**: remove the entry from `tests/skill-names-pending.txt`. Never add one for a new skill.
6. **Checks**: run the repo's tests.

## Enforcement

`tests/cases/51-skill-names.sh` fails on a name no row matches, on any `use-case-` skill and on a workflow nothing links; `46-commands-verb-first-and-dispatch.sh` fails on a command without its workflow. The test reads names only: it cannot tell an adapter from another skill in the plugin of outside capabilities, or a noun from a verb, so rows 3 and 5 are also a review check. Names that predate these rules are listed in `tests/skill-names-pending.txt`; the list only shrinks.
