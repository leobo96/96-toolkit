# Tech lead & routing-doing

## Tech lead & routing-doing

# How the plugins communicate

The plugins form a star. Workers know nothing about each other. A manager (`manager-entry`, or a repo's own orchestrator) knows all of them, hands each one its work in a brief, and collects the reports. This page explains the rules and walks through examples.

## 1. The shape

```mermaid
flowchart TD
    U([User]) --> MGR[manager-entry<br/>tech lead / orchestrator]
    MGR -->|brief| PM[PM / ux-researcher]
    MGR -->|brief| DES[designer / ui-designer]
    MGR -->|brief| DR[design reviewer]
    MGR -->|brief| ENG[coder / eng]
    MGR -->|brief| ER[code reviewer / eng-reviewer]
    MGR -->|brief| QA[qa]
    MGR -->|brief| SEC[security]
    MGR -->|brief| PLAT[platform]
    MGR -->|brief| OPS[application<br/>use cases]
    MGR -->|brief| DEX[dev-ex]
    MGR -->|brief| LIB[documentation]
    CONST[(common<br/>shared rules, vocabulary)]
    QA & SEC & PLAT & OPS & DEX & LIB & PM & DES & DR & ENG & ER -.reads.-> CONST
```

- Solid arrows are work going down and a report coming back up.
- Dotted arrows are the only dependency a worker has: the constitution (shared rules and the repo vocabulary) and `common`.
- Workers never point at each other. A test (`tests/cases/33-composition-root-modules.sh`) fails if a worker's dependencies skill names another worker.

## 2. Who knows what

| Plugin | Knows |
|---|---|
| `common` | nothing |
| `common` | the constitution |
| `product`, `platform`, `qa`, `security`, `dev-ex`, `application`, `documentation`, `management` | the constitution and soft-skills only |
| `manager-entry` | every worker (its `<plugin>-dependencies` skill maps each alias) |
| `manager-entry` | the full list of modules and what each provides |

Inside `product`, the PM, designer, design reviewer, coder and code reviewer are dispatched one at a time by `manager-entry` and report back to it. They refer to one another by role words ("the coder", "the code reviewer").

## 3. Role words and the brief

A worker that needs another role's rule says it in plain words. The manager writes the exact skill into the brief.

```mermaid
sequenceDiagram
    participant M as Manager (manager-entry)
    participant P as platform
    participant Q as qa
    M->>M: look up "quality gate" in registry.md
    M->>P: Brief: ship PR 42. The quality gate is sign-off.
    P->>P: its ship skill says "check the quality gate verdict"
    P->>P: reads the brief, finds sign-off
    P-->>M: report: PR carries PASS, merged
```

The lookup table is `plugins/management/registry.md`.

If the brief does not name the skill, the worker does not guess. It skips that step and says so in its report. The rule lives in `agent-behavior-rules/references/subagents.md`.

## 4. Example: a feature end to end

```mermaid
sequenceDiagram
    participant U as User
    participant M as manager-entry
    participant C as coder
    participant R as code reviewer
    participant Q as qa
    participant S as security
    participant P as platform
    U->>M: add an invite flow
    M->>C: brief: conventions skill; goal, files, acceptance
    C-->>M: files changed, checks, open risks
    M->>R: brief: review this diff
    R-->>M: findings, none blocking
    M->>Q: brief: QA sign-off for this diff
    Q-->>M: PASS
    M->>S: brief: security sign-off (it touches auth)
    S-->>M: PASS
    M->>P: brief: ship. Quality gate is sign-off, security gate is sign-off-securing
    P-->>M: merged, promotion PR opened
    M-->>U: outcome first, then what changed
```

`manager-entry` dispatches each product role itself, one at a time, so every role stays one dispatch deep. There is no product hub agent.

## 5. Example: product roles never talk directly

```mermaid
flowchart LR
    DES[designer] -- report --> MGR[manager-entry]
    MGR -- design doc in the brief --> ENG[coder]
    ENG -- report --> MGR
    MGR -- diff in the brief --> ER[code reviewer]
    ER -- findings --> MGR
```

The designer never hands a spec to the coder. It reports to `manager-entry`, which passes the spec on in the next brief.

## 6. Example: a missing dependency

The user installs only `platform` and `common`. Platform's ship skill says "check the quality gate verdict". No manager briefed it, so it does not know a QA skill. It says: "the brief did not name the quality gate, so I did not check for a verdict", skips that step, and reports.

Every worker's own `<plugin>-dependencies` skill states what happens when something it relies on is absent: optional means skip and continue, required means stop and ask.

## 7. Adding a new worker

1. Create the plugin in the appropriate layer (`domain-*`, `application`, or `infra-*`). Its dependencies skill lists at most `common`.
2. In its skills, name other roles by plain words only.
3. In `manager-entry`, add the worker to its dependencies table and add each new role word to `registry.md`.
4. Add the worker to `manager-entry`.
5. Run `bash tests/run.sh`. The layering test fails if the worker names another worker.


---

## Plugin: `management`

**5 skill(s):**

- [`issue-assigning`](skills/issue-assigning.md)
- [`roots-composing`](skills/roots-composing.md)
- [`role-impersonating`](skills/role-impersonating.md)
- [`manager-entry-agent-soul`](skills/manager-entry-agent-soul.md)
- [`routing-doing`](skills/routing-doing.md)
