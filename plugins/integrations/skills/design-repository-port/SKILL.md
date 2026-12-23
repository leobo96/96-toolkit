---
name: design-repository-port
description: "Use when any design work is about to start (slides, website, prototype, canvas frames, app UI) or a skill searches design references: the gate 'no design before references from Mobbin and Refero', the port operations and the adapters."
user-invocable: false
capabilities:
  inputs:
    - name: query
      type: string
      required: true
      description: The search query (pattern category, platform, keywords)
    - name: platform
      type: string
      required: false
      description: Target platform (ios, android, web)
    - name: category
      type: string
      required: false
      description: Pattern category (navigation, form, layout, component, color, typography)
  outputs:
    - name: results
      type: string
      description: Curated design inspiration results from the bound adapter
  preconditions:
    - skill: design-repository
      reason: Requires design-repository dependency port
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

# Design repository port

A vendor-neutral set of operations for searching design inspiration repositories. Callers say "the `design-repository` dependency" and use the operation names below; each adapter binds them to one product's tools.

## The gate: no design before references

**We do not design until design references have been checked in Mobbin and in
Refero.** It binds every design output: slides, website, UX prototype, canvas
frames, app UI, design-system visuals; new work, refresh and restyle alike.

1. Before the first layout, mock, token or screen, search **both** repositories
   for the surface, the pattern and the platform in hand. Run `search-patterns`,
   then `get-pattern` on the ones that matter, and look at the images.
2. Record them where the design is written (the brief, spec, plan or decision
   log), under `References`: per entry the repository, its link, what is taken
   and what is left. At least two from each repository, or a line saying what
   was searched there and that nothing fitted.
3. Only then design. Each main design decision names the reference it comes
   from, or says it has none.
4. A repository that cannot be reached (server not added, not signed in, no
   plan, rate limit) **stops the design work**: say which one and how to connect
   it (its adapter). Go on without it only when the person says so for this
   task, and record that waiver. Never fill the gap from memory or invent a
   reference.

Searching is an outside call, so the entry shell (or the main session) makes
it, before the first design role is dispatched, and puts the record in each
design brief (its `Outside data`). A role that gets a brief without it does not
design: it returns a question naming what to search, and is dispatched again
with the answer.

The gate is for newly produced design. It does not apply to reading or auditing a
design that already exists, or to recording a DESIGN.md from existing code.

Reviewers treat a newly produced design with neither the record nor the waiver
as P0.
References are material to learn from: never copy a product's layout, brand or
assets wholesale.

## Operations

| Operation | Kind | What it does |
|---|---|---|
| search-patterns | read | Search design repositories for inspiration matching query, platform, and category |
| get-pattern | read | Get one pattern detail by reference ID |
| list-categories | read | List available pattern categories |

## Adapters

| Repository | Adapter |
|---|---|
| Mobbin | `mobbin-design-repo` |
| Refero | `refero-design-repo` |

The gate uses both. A repo's `DesignRepository` value only says which one to
search first; it never drops the other. With no adapter able to answer, the gate
above applies.
