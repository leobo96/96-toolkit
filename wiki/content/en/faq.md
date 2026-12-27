# FAQ

## Can I install just one plugin?

Yes. Each plugin installs on its own: add the marketplace once, then install the plugin you want.

```
claude plugin marketplace add leobo96/96-toolkit
claude plugin install qa@96-toolkit --scope user
```

## What is the difference between a skill and an agent?

A skill is one capability. An agent is a role that loads skills and works from a brief. [How skills work](/concepts/how-skills-work/)

## What does owner-only mean?

Listed, but with no install command: it holds the owner's release workflows; the typed commands are in `admin`. Today the only owner-only plugin is [release](/plugins/release/).

## Where did the old leo- names go?

The marketplace was `leo-agent-plugins`; it is now `96-toolkit`. <!-- renames-skip --> The `leo-` prefix was dropped everywhere, and `scripts/renames.tsv` lists every old name.

## Why does guard have no skills?

Guard is hooks and lint that block costly mistakes, not advice. [Policy and mechanism](/concepts/policy-and-mechanism/)

## What are a port and an adapter?

A port is a neutral contract for an outside tool; an adapter binds it to one product. [Repo vocabulary](/concepts/repo-vocabulary/)
