---
name: prototype-planning
description: "Use when a task changes what a person sees or how information is organised (UI, redesign, site or wiki structure) at tier L: a reviewed prototype artifact and the person's pick come before the implementation plan."
user-invocable: false
capabilities:
  inputs:
    - name: design_doc
      type: string
      required: true
      description: Path of the approved (or draft) design from brainstorming
    - name: design_md
      type: string
      required: false
      description: Path of DESIGN.md or the surface's tokens, when the repo has them
  outputs:
    - name: prototype_artifact
      type: string
      description: Link or path of the published prototype artifact, with its version
    - name: decision
      type: string
      description: The variant the person picked, or the changes they asked for
  preconditions:
    - skill: design-repository
      reason: No design before Mobbin and Refero references
    - skill: prototype-designing
      reason: Defines the prototype document shape
    - skill: canvas-spec-writing
      reason: The prototype brief is a canvas spec of the surfaces
    - skill: prototype-builder-agent-soul
      reason: The prototype is built by the prototype-builder role
    - skill: prototype-reviewer-agent-soul
      reason: The exercised prototype is scored by the prototype-reviewer role
    - skill: artifact-port
      reason: The prototype is published through the artifact port, never a named host
  effects:
    - asks_user: true
      writes_outside: true
  eval:
    pass_criteria:
      - No implementation plan or product code is written before the person has chosen from the prototype
      - The prototype shows the states that decide the design, not a static screenshot
      - The artifact is published through the artifact port
    timeout: 60
---

# Prototype before plan

Asked to do the whole job (not loaded only for its rules): run `../../workflows/use-case-plan-from-prototype.yml` (from this skill's folder) in `depends_on` order; a step naming this skill means these rules.

**References first.** Do not design until the gate of the `design-repository` dependency has passed: references from Mobbin and from Refero, searched and recorded.

For work whose result is something people look at and move around in, the plan is written from a prototype the person has reacted to, not from a design document alone. A document describes a structure; a prototype lets the person feel whether it works. This skill is the gate between the approved design and the implementation plan.

## When it applies

The task changes a screen, a flow, a navigation or the way information is organised (a redesign, a new area of a product, a wiki or docs site structure), and it is tier L or has an open design question. It does not apply to a bug fix, a copy tweak, a token swap or a change the person already showed whole in a message.

## Order

1. **Design first.** Brainstorming has produced the design document (goals, non-goals, the structure to try). Do not prototype before it exists.
2. **Explore the standard.** For a surface type with published industry practice (a docs site or wiki, a dashboard, a checkout, a settings area), read the standards the owning skill holds first (for a wiki or docs site, the documentation plugin's wiki guidelines). If it is missing, older than six months, or does not cover the surface, explore: name the best-known examples and standards, open every source you quote, label each finding verified or reported, and save the result in the owning skill's `references/` before prototyping. The prototype brief cites it; the reviewer judges against it.
3. **Brief.** Read `DESIGN.md` and the design-system tokens when the repo has them. Write the prototype brief as a canvas spec of the surfaces that carry the decision (`canvas-spec-writing`, `prototype-designing`): which screens, which states, which variants.
4. **Build.** Dispatch `prototype-builder` with the brief. The prototype is throwaway artifact code, never production code.
5. **Publish.** Publish through the artifact port (`artifact-publishing` dependency): the adapter for the repo's `Artifacts` value binds it to Claude, OpenDesign or a local file. Update an earlier version of the same prototype instead of creating a duplicate.
6. **Review.** Dispatch `prototype-reviewer` on the published artifact (a different agent from the builder), passing it the local source file too. Fix every P0 and P1 finding, republish. That one review is enough to go on: the person's pick decides.
7. **Decide.** Give the person the link and ask which variant to take, or what to change, through the ask-user tool. Their pick is recorded in the design document.
8. **Plan.** Only now is the plan written: a caller with its own plan step writes it there, otherwise invoke `plan`. The plan names the prototype and the chosen variant as its source of truth for the interface.

## What the prototype must show

The states that decide the design, as one self-contained page the person can click through: each main surface, navigation between them, the empty and long-list cases, a narrow-screen view, and the alternatives side by side (variant switch) when the design has an open choice. A static picture of one screen fails this skill.

## Rules

- No product code, no implementation plan and no scaffolding before the decision in step 7.
- The prototype uses the repo's tokens and components where they exist; where they do not, say so on the page.
- Content is real (the actual plugin, skill and page names), not lorem ipsum, because layout decisions depend on the real lengths.
- The prototype never carries secrets, customer data or tokens.
- If the artifact host is not reachable, the port already falls back (hosted, then local); say so once and go on.
- If the person changes the structure at step 7, update the design document and the prototype before planning; do not plan from a prototype that no longer matches.

## Report

**Reports to:** the lead that dispatched it. Always report, outcome first.

- **Outcome:** done, partial or blocked against the brief.
- **Artifact:** link or path, version, created or updated.
- **Review:** prototype-reviewer score and open findings, or `none`.
- **Decision:** the variant the person picked or the changes asked for, or `pending`.
- **Unverified:** states not exercised, or `none`.
- **Outside requests:** the publish, if the entry shell must fulfil it.
- **Next steps:** `plan` when the decision is recorded.
