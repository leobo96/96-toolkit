# Architecture

Why this repo is shaped the way it is. Charts explain the concepts; words serve the charts.

```mermaid
flowchart LR
    subgraph Problem ["Three sources of drift"]
        A["Same rule written twice"]:::prob
        B["Rule and command in one file"]:::prob
        C["Harness detail leaking into shared text"]:::prob
    end

    subgraph Solution ["Three decisions"]
        D["Policy & mechanism apart"]:::sol
        E["Script inside the skill"]:::sol
        F["One payload, two harnesses"]:::sol
    end

    A --> D
    B --> E
    C --> F

    classDef prob fill:#ffebee,stroke:#c62828,stroke-width:2px
    classDef sol fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

## The problem this repo solves

One set of coding preferences has to work in many repos, on two agent harnesses, without drifting. Drift comes from three places:

1. **The same rule, written twice** in two places that disagree.
2. **A rule and the command that implements it** living in one file, so a change to the tooling rewrites the rule (and a change to the rule churns the tooling).
3. **A harness-specific detail** leaking into shared text, so the shared text only works on one machine.

The three decisions below fix each.

## Decision 1: policy and mechanism live apart

```mermaid
flowchart TD
    subgraph SKILL ["Skill folder"]
        SKILLMD["SKILL.md<br/><small>Policy: rules,<br/>consent boundary,<br/>output contract</small>"]:::policy
        REF["references/<br/><small>Mechanism: commands,<br/>flags, queries, ids</small>"]:::mech
        SCRIPT["scripts/<br/><small>Mechanism: executable</small>"]:::mech
    end

    SKILLMD --- REF
    SKILLMD --- SCRIPT

    classDef policy fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef mech fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
```

Every skill is split in two layers:

| Layer | Where | Holds | Changes when |
|-------|-------|-------|--------------|
| **Policy** | `skills/<name>/SKILL.md` | When to use the skill, the rules, the consent boundary, the output contract | the *standard* changes |
| **Mechanism** | `skills/<name>/references/*.md`, `skills/<name>/scripts/*` | The commands, the flags, the queries, the ids | the *tooling* changes |

A rule is a statement about what must be true. A mechanism is the thing that does it. The policy never carries a command; the mechanism never carries a rule.

**Why.** A standard change and a tooling change are different kinds of work, with different risk, and they should not share a diff:
- Changing the CI policy edits prose. It cannot break the CI tooling, because the tooling is not in the file.
- Changing the CI tooling edits code. It cannot silently change what the agent is allowed to do, because the rule is not in the file.

It also shrinks what the model reads. `leo-agentic-qa-ci-failure-fixer/SKILL.md` went from 9.6 KB to 5.5 KB when its commands moved to `references/`. The always-loaded part of a skill should carry the rules, not the shell.

And it makes mechanics testable. A rule cannot be unit-tested; a script can. Moving the failing-job lookup out of the prompt and into `skills/leo-agentic-qa-ci-failure-fixer/scripts/leo-ci-failures.py` turned an untestable instruction into something with an exit code, three input modes (`--sha`, `--run`, `--pr`) and verifiable output. The script exits 1 on error, so a failed query is never read as "green".

**The rule of thumb.** If you can write it as a rule, it belongs in `SKILL.md`. If it is a command, a flag, a query or an id, it belongs in `references/` or `scripts/`.

**What was rejected.** Keeping the commands inline in `SKILL.md` and hoping the model runs them correctly: the failure mode is silent and invisible (a mistyped flag, a pipeline that returns nothing, a job id that is actually a check id). A script fails loudly and is checked by a test.

## Decision 2: the script lives inside the skill

```mermaid
flowchart LR
    subgraph Skill ["One skill, portable"]
        SKILLMD2["SKILL.md"]:::p
        SCRIPT2["scripts/<name>.py"]:::p
    end

    subgraph HarnessA ["Claude Code harness"]
        HA["skill_dir relative paths"]
    end

    subgraph HarnessB ["Hermes harness"]
        HB["skill_dir relative paths"]
    end

    SKILLMD2 --- SCRIPT2
    SCRIPT2 --> HA
    SCRIPT2 --> HB

    classDef p fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

A skill that needs code puts it in `skills/<name>/scripts/`, not in the plugin's `bin/`. The script then travels with the skill, so its path is relative to the skill folder — `scripts/<name>.py` — and resolves the same way in every harness. Repo-wide setup scripts live in `scripts/setup/` (`leo-setup.py`, `leo-install-settings.py`, `leo-link-team-skills.sh`); plugins have no `bin/`.

This is what keeps the payload portable across harnesses. A path built from a harness-specific variable would have to be written twice.

## Decision 3: one payload, two harnesses

```mermaid
flowchart TD
    PLUGIN["Plugin directory<br/>one payload"]:::payload
    CC[".claude-plugin/plugin.json<br/>Claude Code manifest"]:::cc
    HERMES["plugin.json<br/>Hermes manifest"]:::hermes
    SKILL["skills/<name>/SKILL.md<br/>same skill in both"]:::both
    HOOKS["hooks/hooks.settings.json<br/>same hooks, translated events"]:::both

    PLUGIN --> CC
    PLUGIN --> HERMES
    PLUGIN --> SKILL
    PLUGIN --> HOOKS

    classDef payload fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    classDef cc fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef hermes fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef both fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

The same plugin directory serves Claude Code and Hermes. Two manifests, one payload.

| File | Claude Code | Hermes |
|------|-------------|--------|
| `.claude-plugin/plugin.json` | the manifest | ignored |
| `plugin.json` (plugin root) | ignored | Agent Plugins v1 manifest |
| `skills/<name>/SKILL.md` | the skill | the same skill, namespaced `leo-qa:<name>` |
| `hooks/hooks.settings.json` | the hooks | the same hooks; Claude's event names are translated |

Both manifests carry the same `name` and `version`; `tests/cases/07-marketplace-manifest.sh` fails when a plugin lacks the root manifest or the two disagree.

**The invariants that keep one payload working in both:**
- **Frontmatter stays plain.** Line 1 `---`, line 2 `name:`, line 3 `description: Use when ...`, then the rest, then `---`. A plain YAML scalar may not contain `": "`, so a description with a colon in it is **reworded** (the colon becomes a dash or a comma), never quoted.
- **`allowed-tools` is a comma-separated string**, never a YAML list — Hermes' portable validator requires a string.
- **`argument-hint` is quoted** when YAML would read it as a flow sequence (`[watch]`).
- **No harness-only variable in a shared path.** `${CLAUDE_PLUGIN_ROOT}` is Claude Code's plugin-root variable; Hermes does not expand it. Use a path relative to the skill folder, or a variable both harnesses expand.

**Why not two copies?** A vendored copy of the plugin is already the norm in a target repo (`.agent-catalog/plugins/<plugin>/`), and it is how the rules reach a repo that does not install the plugin. Two maintained copies would be a third, worse one.

## Layers

```mermaid
flowchart TB
    subgraph Always ["Always loaded<br/>every session"]
        A1["CLAUDE.md / AGENTS.md"]:::layer
        A2["leo-prereqs.py session hook"]:::layer
        A3["skills (longer rules)"]:::layer
    end

    subgraph OnDemand ["On demand<br/>skill invoked"]
        O1["skills/<name>/SKILL.md"]:::layer
    end

    subgraph Mechanic ["Mechanic<br/>skill needs it"]
        M1["skills/<name>/references/"]:::layer
        M2["skills/<name>/scripts/"]:::layer
    end

    subgraph EventDriven ["Event-driven<br/>SessionStart, PreToolUse, PostToolUse, Stop, UserPromptSubmit"]
        E1["hooks/"]:::layer
    end

    subgraph Enforced ["Enforced<br/>tool call, lint, test"]
        EN1["plugins/leo-repo-guardians/hooks/guards/"]:::layer
        EN2["plugins/leo-repo-guardians/biome-plugins/"]:::layer
    end

    classDef layer fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
```

Each plugin is layered by *when* a thing is loaded, and each layer has one home. The full table is in [docs/raw_sources/layout.md](docs/raw_sources/layout.md); the shape is:

| Layer | When | Where |
|-------|------|-------|
| Always loaded | every session | the repo's `CLAUDE.md`/`AGENTS.md`, plus the `leo-prereqs.py session` SessionStart hook; longer rules live in skills |
| On demand | a skill is invoked | `skills/<name>/SKILL.md` |
| Mechanic | the skill needs it | `skills/<name>/references/`, `skills/<name>/scripts/` |
| Event-driven | SessionStart, PreToolUse, PostToolUse, Stop, UserPromptSubmit | `hooks/` |
| Enforced | on a tool call, lint or test | `plugins/leo-repo-guardians/hooks/guards/`, `plugins/leo-repo-guardians/biome-plugins/` |

A rule has exactly one home (`tests/cases/21`). When two places seem to need the same rule, one of them is wrong: it is a reference, not a second copy.

## What a skill looks like now

```
skills/leo-agentic-qa-ci-failure-fixer/
  SKILL.md                              policy: rules, output contract, guardrails
  references/ci-diagnosis-execution.md  mechanism: the commands, in order
  references/triage-sweep.md            mechanism: the sweep variant
  references/watch.md                   mechanism: the watch-only variant
  scripts/leo-ci-failures.py            mechanism: the failing-job lookup
```

## Consequences to keep in mind

- **A skill's `SKILL.md` must not grow commands.** If it needs one, it needs a `references/` file, and the reference owns the command.
- **A script must not carry a rule.** If it needs one, the rule stays in `SKILL.md` and the script enforces a decision the policy already made.
- **Renaming the plugin is not a manifest edit.** It also touches the marketplace entry, `tests/lib.sh` (the suite points at the plugin folder), the vendored-copy detection in `scripts/setup/leo-prereqs.py` and `plugins/leo-repo-guardians/hooks/leo-lib.sh`, and any plugin that depends on it. The row in `scripts/leo-renames.tsv` makes the vendored copies in other repos update with one script run.
- **The frontmatter constraint is a real constraint.** A colon in a description is not a cosmetic problem: it breaks the YAML parse in one harness or fails the repo's own test in the other. Reword it.

## Composition root

```mermaid
flowchart TD
    ENTRY["leo-agentic-manager-entry<br/>composition root<br/>alias table + modules map + repo vocabulary"]:::root
    REG["registry.md<br/>alias → plugin + interface + need"]:::table
    MODULES["modules.md<br/>module kind + contents + deps"]:::map

    ENTRY --> REG
    ENTRY --> MODULES
    REG -.->|rebindable| P1[("Any plugin")]
    MODULES -.->|declares| P2[("Any plugin")]

    classDef root fill:#7b1fa2,stroke:#4a148c,stroke-width:3px
    classDef table fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    classDef map fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

Plugins are independent units, and a **module is a plugin**. A module refers only to itself. When one of its skills or agents needs something from another module, it says "the `<alias>` dependency", and the alias is defined in exactly one place: the registry table in `leo-agentic-manager-entry`. A **capability** alias names an intent another module serves; a **knowledge** alias names rules the caller loads into its own context. The table maps each alias to the other module and the interface that serves it, and says whether it is required or optional.

How the modules compose lives in one place, the `leo-agentic-manager-entry` plugin: for every plugin, its kind, what it provides and which modules it depends on. It is installed with the others so skills and agents can read it at runtime, and this file does not repeat it (a rule has one home). A test (`tests/cases/33`) checks that every plugin is described and every alias a plugin uses is defined in the registry table; `tests/cases/34` checks that every alias resolves to a skill or agent that exists, that a capability alias into a role module resolves to that role's agent, and that no plugin outside the registry names another plugin.

## Module kinds and transports

```mermaid
flowchart LR
    subgraph Role ["Role module<br/>agent is the interface"]
        R1["leo-agentic-manager-entry"]:::role
        R2["leo-agentic-manager-product"]:::role
        R3["leo-agentic-qa"]:::role
        R4["leo-agentic-security"]:::role
        R5["leo-agentic-platform"]:::role
    end

    subgraph Library ["Library module<br/>no agent facade"]
        L1["leo-repo-shared"]:::lib
        L2["leo-agentic-librarian"]:::lib
        L3["leo-repo-adapters"]:::lib
        L4["leo-agentic-copywriter"]:::lib
        L5["leo-repo-visual"]:::lib
    end

    subgraph Enforced2 ["Enforced module<br/>nothing to call"]
        G1["leo-repo-guardians"]:::enf
    end

    classDef role fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef lib fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef enf fill:#ffebee,stroke:#c62828,stroke-width:2px
```

Every module is one of three kinds, declared in its `modules.md` heading — that heading is the one home of the classification:

- **Role** (`leo-agentic-manager-entry`, `leo-agentic-manager-product`, `leo-agentic-qa`, `leo-agentic-security`, `leo-agentic-platform`, `leo-repo-prod-ops`, `leo-repo-dev-ex`): **the agent is the interface**. A capability alias into a role module names the intent and resolves to the role's agent, never to one of its skills; the skills are the role's private implementation, reached through the lanes the agent file declares (intent → skill, so the role picks its own lane). The agent file is the contract — scope, lanes, prohibitions, report, handoff. `leo-agentic-manager-product` is the multi-agent case: it has no single facade, the interface is the sub-role's agent (`leo-ux-researcher`, `leo-ui-designer`, `leo-eng`, and their reviewers).
- **Library** (`leo-repo-shared`, `leo-agentic-librarian`, `leo-repo-adapters`, `leo-agentic-copywriter`, `leo-repo-visual`, `leo-repo-admin`): no agent facade, fake or otherwise. The interface is the skill or port an alias names — a procedure to load, a port to call, a command to invoke — and a capability alias into a library module resolves to that skill.
- **Enforced** (`leo-repo-guardians`): hooks and lint rules that act on their own. It exposes nothing to call, no alias resolves into it, and it names no other plugin.

The same role interface has **two transports**, chosen for cost and isolation, not for semantics. **Impersonation** is the default and the in-process call: the lead resolves the intent through the registry, lane-loads only the lane's skill plus the role's always-on skills (the `skills:` preload is for a spawned session), adopts the contract, and closes with the role's report. **Spawning** is the remote call and the motivated exception, only for independence (a reviewer or gate is never the session that produced the work), real parallelism, context protection, or a `tools:` restriction the harness must enforce — impersonation does not inherit it. The protocol, including role-switch hygiene inside one session, lives in the `role-playing` dependency; test 39 checks every agent that can spawn points at it or declares it never dispatches.

The communication contract is the same on both transports: each agent is a function, brief (input) → computation → report (output), and its agent file declares the signature — Brief fields owned by the callee, Report as a field list, a `blocked` return when a required brief field is missing and underivable. Impersonating writes the brief block before opening the role and the report block at close, in-session; spawning serialises the same blocks. The global index (`leo-index.json`) is the directory that finds the role; the agent file is the per-module door that says how to talk to it. Adapters stay a library below this flow: no brief, no judgement — the orchestrator is their only caller, feeding roles `Outside data` and applying their `Outside requests`.

One consequence for callers: a capability caller declares intent and preconditions, never a section inside the target — the lane is the role's private choice. Sections stay citable only through knowledge aliases, where the loaded skill's sections are its interface.

## Org model: tiered roles

```mermaid
flowchart TB
    subgraph T0 ["Tier 0 — Tech Lead / Entry Shell"]
        E[("leo-agentic-manager-entry<br/>sizes & routes<br/>only outside-system caller")]:::t0
    end

    subgraph T1 ["Tier 1 — Libraries & Enforced"]
        S[("leo-repo-shared<br/>handoff, team messages, slides")]:::t1
        LIB[("leo-agentic-librarian<br/>docs governance, wiki curation")]:::t1
        G[("leo-repo-guardians<br/>hooks, guards, Biome lint")]:::t1
    end

    subgraph T3P ["Tier 3 — Product Team (via lead)"]
        PM[("leo-ux-researcher<br/>idea → PRD → tracker")]:::t3
        D[("leo-ui-designer<br/>canvas, motion, prototype")]:::t3
        C[("leo-eng<br/>backend & frontend code")]:::t3
    end

    subgraph T3I ["Tier 3 — Independent pillars"]
        QA[("leo-agentic-qa<br/>QA sign-off gate")]:::t3
        SEC[("leo-agentic-security<br/>security sign-off gate")]:::t3
        PLAT[("leo-agentic-platform<br/>CI/CD, ship, promote")]:::t3
        OPS[("leo-repo-prod-ops<br/>triage, support ops")]:::t3
    end

    E -->|directs| S
    E -->|directs| LIB
    E -->|directs| G
    E -->|directs| PM
    E -->|directs| D
    E -->|directs| C
    E -->|directs| QA
    E -->|directs| SEC
    E -->|directs| PLAT
    E -->|directs| OPS

    PM -.->|reports| E
    D -.->|reports| E
    C -.->|reports| E
    QA -.->|reports| E
    SEC -.->|reports| E
    PLAT -.->|reports| E
    OPS -.->|reports| E

    classDef t0 fill:#7b1fa2,stroke:#4a148c,stroke-width:3px
    classDef t1 fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    classDef t3 fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
```

The repo's roles follow a tiered organigram. Every role is separate. `leo-agentic-manager-entry` is Tier 0 and directs all Tier 3 pillars and the product roles.

| Tier | Role | Responsibility |
|------|------|----------------|
| Tier 0 | `leo-agentic-manager-entry` | Entry shell and tech lead of every session: holds the session's tools and permissions, sizes and routes the request, is the only outside-system caller, judges the domain, coordinates review and QA. |
| Tier 1 | `leo-repo-shared` (library) | Handoff notes, team messages and slide decks. Depends only on `leo-agentic-manager-entry`; reached through the optional `handoff` and `team-messaging` knowledge aliases. |
| Tier 1 | `leo-agentic-librarian` (library) | Docs governance and wiki curation. Builder/reviewer split: builder drafts docs from raw sources, reviewer audits them against governance rules. Depends only on `leo-agentic-manager-entry`; its capability aliases resolve to its skills, not to an agent. |
| Tier 1 | `leo-repo-guardians` (enforced) | Session and tool hooks, workflow guards, Biome lint plugins. Independent: no alias resolves into it, no other plugin named. |
| Tier 3 | `leo-agentic-qa` | Independent verification, pre-launch sweep, sign-off gate. |
| Tier 3 | `leo-agentic-security` | Independent security verification, sign-off gate after QA. Outside `leo-agentic-manager-product`, like QA. |
| Tier 3 | `leo-agentic-platform` | CI/CD, git flow, SST ops, release & infra. |
| Tier 3 | `leo-repo-prod-ops` | Triage, Dependabot, Sentry, live product ops. |

### Product team

| Sub-team | Roles |
|----------|-------|
| PM | `leo-ux-researcher`, `leo-pm-reviewer` |
| Design | `leo-ui-designer`, `leo-ui-designer-reviewer`, `leo-ui-designer-prototype-builder`, `leo-ui-designer-prototype-reviewer` |
| Eng | `leo-eng`, `leo-eng-reviewer` |

`leo-agentic-manager-entry` reaches each product role directly, one at a time — impersonating it by default, spawning it when a motivation applies — and each reports back to it. **Zero direct peer-to-peer edges** exist among product roles: leo-ux-researcher never dispatches leo-ui-designer, leo-eng never dispatches leo-ui-designer-reviewer, etc.

## Product flow

```mermaid
flowchart LR
    subgraph Flow ["Product flow — brief in, report + artifact out"]
        S1["1. Specs<br/>leo-ux-researcher<br/>idea / bugfix → PRD"]:::step
        S2["2. Specs review<br/>leo-pm-reviewer<br/>PRD → audit report"]:::step
        S3["3. Visual-design completeness<br/>leo-ui-designer-reviewer<br/>PRD → completeness verdict"]:::step
        S4["4. Design canvas<br/>leo-ui-designer<br/>PRD → canvas spec"]:::step
        S5["5. Design canvas review<br/>leo-ui-designer-reviewer<br/>canvas → audit report"]:::step
        S6["6. Design prototype<br/>leo-ui-designer-prototype-builder<br/>canvas → artifact + ledger"]:::step
        S7["7. Design prototype review<br/>leo-ui-designer-prototype-reviewer<br/>artifact → usability scores"]:::step
        S8["8. Code<br/>leo-eng<br/>canvas → implemented code"]:::step
        S9["9. Code review<br/>leo-eng-reviewer<br/>diff → convention + speed findings"]:::step
        S10["10. Ship gate<br/>QA → platform<br/>verdict → release"]:::step
    end

    M[("Manager<br/>leo-ux-researcher +<br/>flow-coordination<br/>skill")]:::mgr

    M -->|writes brief| S1
    S1 -->|report + artifact| S2
    S2 -->|report + artifact| S3
    S3 -->|report + artifact| S4
    S4 -->|report + artifact| S5
    S5 -->|report + artifact| S6
    S6 -->|report + artifact| S7
    S7 -->|report + artifact| S8
    S8 -->|report + artifact| S9
    S9 -->|report + artifact| S10

    M -.->|collects reports| S1
    M -.->|collects reports| S2
    M -.->|collects reports| S3
    M -.->|collects reports| S4
    M -.->|collects reports| S5
    M -.->|collects reports| S6
    M -.->|collects reports| S7
    M -.->|collects reports| S8
    M -.->|collects reports| S9
    M -.->|collects reports| S10

    classDef step fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef mgr fill:#7b1fa2,stroke:#4a148c,stroke-width:3px
```

The manager coordinates the product flow through the `leo-agentic-manager-product-flow-coordination` skill. Each step is a separate role with its own agent file, skill preload, brief contract, and report+artifact output. The manager resolves intent → role through the registry, writes the brief for each step, routes to the role, collects the report and artifact, and passes the artifact forward as input to the next step.

| Step | Role | Input (brief) | Output (report + artifact) |
|------|------|---------------|---------------------------|
| 1. Specs | leo-ux-researcher | idea / bugfix request | decided PRD page |
| 2. Specs review | leo-pm-reviewer | PRD page | scored PRD audit report |
| 3. Visual-design completeness check | leo-ui-designer-reviewer | PRD + spec completeness bar | completeness verdict |
| 4. Design canvas | leo-ui-designer | PRD + completeness verdict | canvas spec |
| 5. Design canvas review | leo-ui-designer-reviewer | canvas spec | canvas audit report |
| 6. Design prototype | leo-ui-designer-prototype-builder | canvas spec | interactive artifact + mechanics ledger |
| 7. Design prototype review | leo-ui-designer-prototype-reviewer | artifact + ledger | usability scores + findings |
| 8. Code | leo-eng | canvas spec + review verdicts | implemented code |
| 9. Code review | leo-eng-reviewer | diff | convention audit + load-speed findings |
| 10. Ship gate | QA → platform | code review verdict | release decision |

**Every step is a function: brief in, report + artifact out.** The manager owns the flow, routes each step to its role, and never does the step's work itself. Bugfixes do not enter the product flow: they go directly to QA from the entry shell, then security and documentation.

**Brief contract** (every step receives before it opens): Intent, Goal, Inputs (previous step's artifact by reference), Constraints, Acceptance, Outside data, Transport and tier. Missing goal or missing input artifact where the step needs one: return `blocked` naming the missing field.

**Report contract** (every step returns at close): Outcome, Artifact, Changed, Checks, Unverified, Outside requests, Open needs.

**Manager responsibilities:** size and route, write briefs, collect reports, zero peer-to-peer (roles never call each other; every handoff goes through the manager), never does the work.

**Independence:** review steps (specs-review, design-canvas-review, design-prototype-review, coder-review) are spawned or fresh session, never impersonated by the session that produced the work they judge. The manager dispatches them with motivation stated.

## Entry flow

```mermaid
flowchart TD
    REQ[("Request<br/>new feature<br/>or bugfix")]:::req
    E[("Entry shell<br/>leo-agentic-manager-entry<br/>Tier 0 — sizes & routes")]:::entry

    subgraph RouteTo ["Routes to"]
        MP[("manager-product<br/>leo-ux-researcher + flow-coordination")]:::route
        QA[("QA<br/>leo-agentic-qa<br/>sign-off gate")]:::route
        SEC[("Security<br/>leo-agentic-security<br/>sign-off gate")]:::route
        DOC[("Documentation<br/>leo-agentic-librarian<br/>builder/reviewer")]:::route
    end

    REQ -->|sized S/M/L| E
    E -->|new feature| MP
    E -->|bugfix → QA| QA
    MP -->|after specs-review...| QA
    MP -->|after coder-review| SEC
    QA -->|verdict| DOC
    SEC -->|verdict| DOC

    classDef req fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef entry fill:#7b1fa2,stroke:#4a148c,stroke-width:3px
    classDef route fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

The entry flow is use-case driven: a new feature gets routed to the manager-product (leo-ux-researcher + flow-coordination skill), which runs the product flow above. A bugfix instead goes directly to QA, skipping the manager-product. Then comes QA (for features after specs-review), then Security, then Documentation — each a Tier 3 independent pillar reporting to the entry shell. The entry shell sizes the request (tier S, M or L), writes the brief for each step, and is the only outside-system caller.

## Sidecar reviewers

```mermaid
flowchart LR
    D[("leo-ui-designer<br/>produces")]:::doer
    DR[("leo-ui-designer-reviewer<br/>sidecar oversight")]:::reviewer
    C[("leo-eng<br/>produces")]:::doer
    CR[("leo-eng-reviewer<br/>sidecar oversight")]:::reviewer
    P[("leo-ux-researcher<br/>produces")]:::doer
    PR[("leo-pm-reviewer<br/>sidecar oversight")]:::reviewer

    D -.->|spawned/fresh| DR
    C -.->|spawned/fresh| CR
    P -.->|spawned/fresh| PR
    DR -.->|verdict| E2[("entry lead")]
    CR -.->|verdict| E2
    PR -.->|verdict| E2

    classDef doer fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef reviewer fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
```

Reviewers are the independence case of the two transports: spawned or run in a fresh session, never impersonated by the session that produced the work they judge. They never write code or merge. Output is audit reports + fix recommendations, consumed by the doer. Report the verdict to the dispatching lead when review is complete.

## Diagram sources

- `docs/raw_sources/dependency-map/dependency-map.html` — plugin dependency map, generated from `dependency-map.architecture.json` with Archify (`finalize architecture <spec> <html> --quality showcase`). Edit the JSON and re-run; do not hand-edit the HTML.
- `docs/raw_sources/ORGANOGRAM_TARGET_STATE.md` — tier model + dependency mismatches (M1–M7).
- `docs/raw_sources/ORGANOGRAM_CHART.html` — standalone render of the organigram.

## Dependency layers

The module graph is a star: every plugin depends on `leo-agentic-manager-entry` and on nothing else, except `leo-repo-guardians`, which depend on nothing, and the registry depends on nothing (tested). Who directs whom is unchanged: `leo-agentic-manager-entry` delegates to the role modules `leo-repo-dev-ex`, `leo-agentic-platform`, `leo-agentic-qa`, `leo-agentic-security`, `leo-agentic-manager-product` and `leo-repo-prod-ops` — impersonating their agents by default — and reaches the `leo-agentic-librarian` library through its skill aliases, while `leo-repo-admin` holds the commands and preferences the person uses. The constitution and soft-skills content now lives in `leo-repo-shared`, reached through registry aliases.
