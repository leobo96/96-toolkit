---
name: frontend-engineering
description: Use when setting frontend component/data architecture rules.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: react-component-rules
      reason: References react-component-rules in skill body
    - skill: frontend-craft-rules
      reason: References frontend-craft-rules in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
version: "0.1.0"
author: "Hermes Agent"
license: "MIT"
metadata:
  hermes:
    tags:
      - frontend
      - architecture
      - layout
      - hooks
      - container-presentational
    related_skills: ["react-component-rules", "frontend-craft-rules", "component-refactoring", "design-system-component-library"]
---

## When to Use

Use this skill when establishing or enforcing frontend component architecture rules in a repo: separating layout chrome from content, splitting data reads from presentational markup, and consolidating repeated hook logic into a single custom hook. It applies whenever components mix layout, data, and presentation in the same files or folders.

## Rules

These rules apply to this repo and any repo adopting this skill.

### 1. Separate layout from content components

Layout chrome (document shell, navigation rail, top bar, skip link, page grid, footer/colophon) must live in a `layout` folder separate from content/components folders. Layout components never import from site modules or content modules; they are abstract and receive all site-specific data through props.

- Layout folder: `src/modules/_shared/ui/layout/` (or equivalent shared UI layout directory).
- Content/data sources stay in their own modules (e.g. `lib/content`, `lib/theme`).
- Layout components import only from the design system and their own layout folder.

### 2. Separate data concern from presentational concern

Split each feature into a container that owns data and a presentational component that owns markup. Data is fetched/read through a custom query hook and injected into the presentational component via props. The presentational component must not import content or data modules directly.

- Container: calls `useContent`/`useTheme`/etc., computes derived state, passes everything down.
- Presentational: receives all data as props, renders markup only, imports nothing from site data modules.

### 3. Extract a custom hook when more than one hook refers to the same concern

When two or more hooks manage the same concern (scroll state, theme, rail collapse, active navigation id), extract that concern into a single custom hook. Consumers call the one hook instead of duplicating logic inline. The hook takes its inputs as parameters so it stays free of site-content imports.

## Procedure

1. **Audit first.** Grep the repo for presentational components that derive data (`useState`/`useMemo` joining content lists inside a widget/component), then find each component's route/container caller. Do not edit blindly.
2. Identify layout chrome vs content: navigation, rail, top bar, skip link, page grid, footer go to the `layout` folder; page sections and content stay in content modules.
3. Move layout UI files into the layout folder with `git mv`/`git rm` so history is preserved. Then `rmdir` any emptied source folders and re-grep the repo for the old import paths so nothing dangles.
4. Replace site-content imports in layout components with props; move data reads (`useContent`, `useTheme`, `useRail`) into the container/shell.
5. Extract repeated hook logic into one custom hook in the layout folder; give it parameters for everything site-specific.
6. Update the shell/root route to instantiate the container, call the hook, and pass data + scripts into the abstract layout component.
7. Re-export layout components and types from the layout `index.ts` barrel, the main `src/index.ts`, and the package `exports` map so consumers still resolve old import paths.
8. Run typecheck, lint, and build; confirm only pre-existing failures remain.

## Pitfalls

- Moving a file changes its folder depth: recalculate all relative imports from the target location, never copy-paste old paths.
- Forgetting the barrel export leaves dangling imports.
- Leaving data imports inside presentational/layout components couples them to site modules and breaks reuse.
- Extracting a hook but hard-coding site content inside it defeats the separation.
- Re-exporting a type that is not `export type`ed in its source module breaks consumers who import it from the barrel; verify the type declaration is exported before adding it to `src/index.ts`.
- After converting a layout to presentational, drop every hook and value it no longer consumes — including unused entries passed through `Outlet context`. Dead context is silent coupling and fails strict unused-parameter checks.
- Under `noUnusedLocals`/`noUnusedParameters`, an unused destructured prop field, an unused prop, or an unused type import fails typecheck. Remove them as you convert; do not leave "for future use" fields.
- Plain `rm` leaves deletions untracked; use `git rm`/`git mv`.
- In server-loaded sites, route loaders are containers and rendered widgets are presentational: move data derivation into the route's `component()` before passing `entries`/`plugins`/`counts` as props — a `useMemo` that joins data lists inside a widget is a data-concern leak.
- Commit only task-related files; stage unrelated pre-existing working-tree changes separately (do not bundle them into the task commit).

## Session example

Used on `leobo96.github.io`: moved `SiteLayout`, `Navigation`, `Colophon`, `useScrollSpy`, `types` into `src/modules/_shared/ui/layout/`; extracted `useScrollSpy` from `SiteLayout`; moved `useRail`, `theme` (useTheme + THEME_BOOT_SCRIPT), `model`, `useContent` into the layout folder; repointed `__root.tsx`, `RootDocument`, `About`, `Tools`, `Reading`, `Frontispiece`, `home`, `Notes`, `Projects` to the layout paths; promoted the abstract layout into `@leobo96/design-system` as `SiteLayout`/`Navigation`/`Colophon` with data injected via props. Typecheck, design check, layout/look-split check, variants, oxlint, and format all pass on changed files.
