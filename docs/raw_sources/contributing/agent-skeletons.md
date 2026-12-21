# Agent skeletons

Every agent file is the interface of its module: a caller depends on the role, not on the
module's skills, and the skills are the role's private implementation. The role is a
function — **brief (input) -> computation -> report (output)** — and the agent file is its
signature: what it owns, how it routes, what it needs, what it never does, what it returns,
who consumes it. The same signature has two transports — a lead **impersonates** the role in
its own session, or **spawns** it as a subagent; impersonation writes the same brief block
before opening the role and the same report block at close, so the flow of communication
between agents is predictable on both. This skeleton is the contributing contract;
`tests/cases/38` checks that every agent file carries the mandatory sections. The runtime
protocol (when to impersonate, how to open and close a role) lives in the `role-playing`
dependency; each agent file declares its own fields.

## Frontmatter

- `name`: matches the file name.
- `description`: what the role is, what it owns, and what it never does — the dispatch
  surface a lead routes on. Not a summary of the body.
- `model`: `inherit` unless the role pins one.
- `tools:`: the hard restriction, enforced by the harness on a spawned session.
  Impersonation does not inherit it: a role whose tool restriction is the point (a
  read-only reviewer) must be spawned, never impersonated.
- `skills:`: the preload for a spawned session — the module's own skills the role works
  from. It is not the impersonation load list (see Lanes).

## Body: the mandatory sections

```
# <Role> hand (<agent-name>)

## Scope
What the role owns end to end, in a few lines. The boundary against the neighbouring
roles, named by role word, never by another plugin's name.

## Lanes
The internal routing-doing: intent -> the skill that serves it. One lane per intent a caller
can bring; the caller declares the intent, the role picks the lane. Lane-load line:
impersonating this role loads only the lane's skill, plus the always-on skills named
here (or "none"); the skills: preload is for a spawned session.

## Brief
The input signature, owned by the callee — never invented by the caller. A common
envelope with consistent field names where meaning is the same (Intent, Goal, Inputs by
reference, Constraints, Acceptance, Outside data, Transport and tier), plus role- or
lane-specific fields only where the work truly needs more (a reviewer's target and
independence, a gate's evidence, a platform operation's rollback). State the
missing-field behaviour: derive what the repo answers and say what was derived; a
required field that is absent and underivable returns a `blocked` report naming it —
no guessing, no partial work on an undefined scope. Tier S is a one-line brief
(intent, goal, acceptance) with no block. The brief also states the transport:
impersonated, or spawned with its motivation and model.

## Never
The prohibitions that define the role: what it must never do, write, review, sign off
or dispatch. Independence preconditions live here (a gate never signs off work the same
session produced).

## Report
The output contract as a declared field list — the return type. Outcome or verdict
first, then the role's fields (changed, checks or evidence, findings, unverified,
outside requests, open risks), each with its `none` form where empty is valid, so a
consumer can rely on the shape. A `blocked` report uses the same fields, missing
field named under Outcome. The mandatory **Reports to:** line names who receives it;
Limits (stop early, say so, never silently cut scope) close the section.

## Handoff
Who consumes the output and what they do with it: the doer who fixes the findings, the
reviewer who audits the work, the lead who routes the next step. When work stops with
items open, the handoff note for the next owner.
```

Extra sections are allowed between the mandatory ones (a mechanics ledger, routing-doing
rules, testing notes) when the role needs them; the six above — Scope, Lanes, Brief,
Never, Report, Handoff — are always present, in this order.

## One rule, one home

The contract points at skills; it does not repeat them. A rule that lives in a skill
stays in that skill — the agent file names the lane and the boundary, and a caller who
needs the rule loads the lane. If a sentence in an agent file would still be true after
the skill changed, it is contract; if it would go stale, it belongs in the skill.

## Naming other modules

An agent file names only its own plugin's skills (the `skills:` preload and the lanes).
Anything from another module is reached through a registry alias, written as "the
`<alias>` dependency" — never another plugin's name, never another plugin's skill.

## Every agent is born with its reviewer

Creating an agent means creating its parallel reviewer in the same phase —
never a builder, designer or engineer agent without the reviewer that judges
its output in a fresh context, and never as a later add-on. The same holds
for builder/reviewer skill pairs in library plugins. An agent whose output
nobody independent reviews is not done, however good its lanes look.
