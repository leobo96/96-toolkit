---
name: feature-mapping
description: "Use when reading, building or updating the map from user-facing features to routes, modules, data, events, specs and owners."
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
    - name: brief
      type: string
      required: true
      description: The user's brief or request
    - name: pr_number
      type: string
      required: false
      description: PR number or empty to infer from current branch
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: agent-conduct
      reason: Requires agent-conduct dependency port
  effects:
    - writes_file: true
      paths:
        - <skill-specific>
      reason: Skill description indicates writing or creating content
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Feature map

Asked to do the whole job (not loaded only for its rules): run `../../workflows/use-case-feature-map.yml` (from this skill's folder) in `depends_on` order; a step naming this skill means these rules.

One file maps each user-facing feature to its routes, backend modules, data, events, specs, owner and domain terms. Planning and coding start from its entries instead of searching the whole repo. The file is at the path the `Feature map` key names (fallback `FEATURE_MAP.md`). Owners come from the `Domains` key.

## Rules
- **Missing map:** tell the developer and offer to build it before any planning or code. Never build it silently inside another task. If they decline, search the repo as usual and do not ask again this session.
- **One entry per user-facing feature**, in product words. Paths only, no code. Every entry records the commit it was verified at.
- **Stale entry:** an entry whose paths changed since its commit is stale. Re-verify it before relying on it.
- **Brief from the map:** every plan and coder brief names the entry, so whoever implements it searches its paths, not the whole repo.
- **The map narrows the search, the code stays the truth.** When they disagree, read the code and fix the entry.
- **A PR that adds, moves or removes a mapped path updates that entry in the same PR.** A reviewer flags a diff that does not.
- **Build is read-only.** The only file written is the map. The build uses parallel exploring agents, so the agent budget is asked first (the `agent-conduct` dependency).

## References
- Before building the map, read `references/build.md`.
- Before writing or editing an entry, read `references/format.md`.
- Before relying on an entry, or to refresh stale ones, read `references/update.md`.
- `setup scan` reports `featureMap` (missing, stale or current) but never builds it.
