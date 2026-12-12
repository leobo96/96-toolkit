# Tech lead and routing

The tech lead is the default agent of every session. It sizes each change as tier S, M or L, plans it, routes it to the right role, coordinates review and QA, and reports the outcome first.

The entry flow is use-case driven: a new feature is routed to the manager-product, then QA, security and documentation. A bugfix instead goes directly to QA, skipping the manager-product.

```mermaid
flowchart TD
    REQ[("Your request<br/>new feature<br/>or bugfix")]:::req
    E[("Entry shell<br/>leo-agentic-manager-entry<br/>Tier 0 — sizes & routes")]:::entry

    subgraph RouteTo ["Routes to"]
        direction TB
        MP[("manager-product<br/>leo-pm + flow-coordination")]:::route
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

## What it does

When you ask for a change, the tech lead decides how much ceremony it deserves before anyone writes code. A typo needs a one-line plan and a direct edit. A bounded change needs a short plan, one implementation and one review. A feature needs brainstorming, a written plan and your explicit go-ahead.

Tier S is at most three files in one module, with no new abstraction, dependency, schema or infrastructure change. Any backend logic, schema or handler change is at least tier M. Tier L is a feature or an open design question, and ships as one umbrella PR with a sub-PR per task.

The tech lead reaches every role directly: PM, designer, engineer and their reviewers, platform for release and infrastructure, product ops for triage, QA and security for sign-off, and DevEx for agent health. Impersonation is the default transport; spawning needs a stated motivation: independence, real parallelism, context protection, or tool restrictions to enforce.

Because workers do not know each other, a brief declares intents and preconditions, and the registry alias resolves them to the role's agent, never to one of its skills.

## Flows

### Issue assignment

1. Size each owned issue.
2. Name exactly one responsible role, and why.
3. Impersonate that role loading only the needed lane, or spawn it with a stated motivation.
4. Brief it, then verify the work is complete before reporting.

## Where the code lives

- `plugins/leo-agentic-manager-entry/agents/leo-agentic-manager-entry.md`
- `plugins/leo-repo-management/skills/leo-repo-management-assign-issue/`
- `plugins/leo-repo-management/skills/leo-repo-management-routing/references/`
