# FAQ

## Can I install just one plugin?

Yes. Each plugin installs on its own: add the marketplace once, then install the plugin you want.

```
claude plugin marketplace add leobo96/96-toolkit
claude plugin install qa@96-toolkit --scope user
```

Some skills name a dependency by alias. The [roots-composing](/plugins/management/skills/roots-composing/) skill says which module an alias stands for and what to do when it is not installed.

Source: README.md (Install), roots-composing skill

## What is the difference between a skill and an agent?

A skill is one folder, one `SKILL.md`, one capability. Its name describes what it does, never who does it: roles are agents, capabilities are skills. An agent is a role that preloads the skills it needs and works from a brief, returning a report.

Soul skills are a third kind: composition layers that load catalogues into an agent persona. They are not public skill pages; each one is read on its agent page.

Read [How skills work](/concepts/how-skills-work/) for the full anatomy.

Source: Concept: How skills work

## What does owner-only mean?

An owner-only plugin holds jobs for the toolkit owner. It sits in the public marketplace and is listed here, but this wiki offers no install command for it.

Today that is [release](/plugins/release/): the workflows that ship, promote, backport, hotfix and retarget a branch. Their commands live in the admin plugin (hotfix has none).

Source: Registry: plugin release

## Where did the old leo- names go?

The marketplace was renamed from `96-toolkit` to 96 Toolkit (`96-toolkit`). Plugin ids dropped their `leo-`, `domain-` and `infra-` prefixes (`qa` is now `qa@96-toolkit`). In a second step skills, agents, hooks and scripts dropped the prefix too (`qa` is now the `qa` agent, `use-case-triage-inbox` is `use-case-triage-inbox`).

`scripts/renames.tsv` records every old name, and `scripts/apply-renames.py` rewrites a repo that vendored the old names.

Source: README.md (rename notes), CHANGELOG.md

## Why does guard have no skills?

Guard is mechanism, not policy: session, pre-tool and stop hooks, workflow guards and Biome GritQL lint plugins. It blocks mistakes that are expensive to undo, and it is not advice, so it has no skills.

See [Policy and mechanism](/concepts/policy-and-mechanism/) and the [guard overview](/plugins/guard/).

Source: Concept: Policy and mechanism

## What are a port and an adapter?

A port is a vendor-neutral contract for an outside system: tracker, support inbox, error monitor, library docs, analytics, artifacts. An adapter binds a port to one product. Roles never call adapters directly; they return `outside_requests` and the orchestrator fulfils them.

See [Repo vocabulary](/concepts/repo-vocabulary/) and the [integrations overview](/plugins/integrations/).

Source: Concept: Repo vocabulary
