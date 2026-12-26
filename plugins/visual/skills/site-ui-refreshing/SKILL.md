---
name: site-ui-refreshing
description: "Use when changing the look of the leobo96.github.io personal site per its DESIGN.md tokens: preconditions, guard rails and consent boundary."
argument-hint: ''
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: design-repository
      reason: No design before Mobbin and Refero references
  effects:
    - asks_user: true
      writes_outside: true
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Site UI refreshing

Asked to do the whole job (not loaded only for its rules): run `../../workflows/use-case-refresh-site-ui.yml` (from this skill's folder) in `depends_on` order; a step naming this skill means these rules.

**References first.** Do not design until the gate of the `design-repository` dependency has passed: references from Mobbin and from Refero, searched and recorded.

Refresh the leobo96.github.io personal site user interface while staying inside
the DESIGN.md design system. DESIGN.md is the source of truth for tokens,
surfaces, typography, layout, and dark-mode rules. PRODUCT.md grounds the copy
and anti-goals.

## When to Use

The user asks for a UI refresh, redesign pass, or visual polish of the
leobo96.github.io personal site, and wants the result to stay inside the
DESIGN.md design system (oklch tokens, light base, dark full remap, serif +
mono only, no CDN/sans).

## Preconditions

- DESIGN.md and PRODUCT.md exist at the repo root.
- Stack is Vite 6 + React 19 + TypeScript, styles in src/styles/ (tokens.css,
  components.css, fonts.css), components in src/components/.
- Node modules installed; npm run dev / build / typecheck / lint available.

## Product flow (routes through ux-researcher, then QA, security, platform)

A site UI refresh is a full product use case orchestrated by the main
orchestrator, not straight to code:

1. **Product decision (ux-researcher):** scope the refresh — which surfaces
   change, what trade-offs (e.g. focus rings vs. visual minimalism), whether a
   PRD/tracker issue is needed. Decided before any code is written.
2. **Design (designer, routed via the lead):** canvas spec / visual spec per DESIGN.md tokens, approved by the design reviewer. The designer's output is reported as a canvas artifact through the `opendesign-artifact` dependency (DESIGN.md as the brief, the claude design system selected); the adapter holds the daemon steps.
3. **Implementation (coder, routed via the lead):** edits to src/styles and
   src/components per this skill's procedure.
4. **QA sign-off (qa):** typecheck, build, lint, browser verification
   (desktop light, dark mode toggle, mobile breakpoint).
5. **Security (security):** dependency/audit review of any new dependency or
   external link surface introduced.
6. **Platform (platform):** ship/promote to production — PR, merge, deploy,
   release notes if any. Opening the PR and merging it are two asks; say that the merge deploys the site.

Only step 3 touches source files. This skill owns step 3; steps 1, 2, 4, 5, 6
are owned by the other roles and invoked by the main orchestrator after each
preceding step completes.

## Guard rails

- **No arbitrary values, no Tailwind default tokens.** `@theme static` opens with `--*: initial`, so only our tokens generate classes. No `[..]` in a class string, for any property (text size, leading, tracking, radius, z-index, grid columns, filters, transitions, `calc()`/`min()` sizes): a value is a named theme token (`--text-*`, `--leading-*`, `--radius-*`, `--spacing-*`, ...) or a named `@utility` / `@custom-variant` in `src/styles/utilities.css`, named by meaning. The repo's `npm run check:arbitrary` fails on a violation; add it to `lint` when missing.
- **Design tokens live in the Tailwind theme.** Every spacing token (scale steps and layout sizes such as page gap, section padding, rail and content widths) is a `--spacing-<name>` entry in the `@theme static` block of `marginalia.css`, and markup uses the generated utility (`gap-page-gap`, `py-section-y`, `max-w-content-max`, `scroll-mt-36`). No `gap-[var(--x)]`, no raw px in a spacing class, no arbitrary `calc()` with a px literal: put the step in `@theme` (and DESIGN.md) first, then use the utility. Viewport-driven values are overridden on `:root` as the same `--spacing-<name>` variable. Sizes of icons and hairlines (`w-[1px]`) are not spacing.
- Styling is Tailwind v4 utilities over the `marginalia.css` tokens (spacing scale, `--text-<role>` roles). Call `Typography` with a role only. Migration method and traps: the Tailwind migration reference of the `model-designing` skill.

- Light is the base; dark is a full token remap, never the default, never
  derived from prefers-color-scheme.
- One signature per screen: LB mark + magenta rule + "notes, late" — never
  hero and rail together.
- No webfont CDN, no sans, no third font family. One self-hosted
  serif (Newsreader) plus system mono.
- text-muted only for texts >= 18px; small labels use text-secondary.
- Focus ring 2px with 2px offset, accent-primary on light, accent-on-dark on
  dark.
- Reading column max ~75ch; touch targets >= 44px.
- Hero is typographic: no image, no portrait. Milan time is the only live
  datum (rail and footer).
- No numbers as proof, no emoji, no hashtags, no beliefs section, no timeline.

## Procedure

1. Run the `model-designing` gate, then read DESIGN.md and PRODUCT.md to confirm the creative direction is unchanged.
2. Inspect src/styles/tokens.css and src/styles/components.css to map tokens to
   implemented values.
3. Inspect src/components/ for the surface being changed (Hero, About,
   Projects, Notes, Stack, Letture, Layout, Footer).
4. Make the smallest UI change that matches DESIGN.md: fix focus rings, touch
   targets, reduced motion, live data, theme-conditional rendering, orphan
   tokens.
5. Do not add decoration (gradients, glassmorphism, icon tiles, cards as
   hierarchy substitute). Use scale, weight, spacing for hierarchy.
6. Run npm run typecheck and npm run build. Both must pass.
7. Run npm run lint. Confirm no new errors introduced in files you touched;
   pre-existing errors in index.html, main.tsx, App.tsx, biome.json are out of
   scope.
8. Open http://localhost:5175/ in a browser and verify: desktop light, dark
   mode toggle, mobile breakpoint (rail hidden, mobile bar sticky), focus
   visibility.

## Consent boundary

- This skill edits source files only; it does not commit, push, or deploy.
- Ask the user before opening a PR.
- Ask again, separately, before merging it or pushing to origin/main: that deploys the live site.

## Report

When finished, report: files changed, lint/typecheck/build status, what was
verified visually, and any open decisions for the user.
