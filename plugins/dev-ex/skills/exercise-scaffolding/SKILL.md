---
name: exercise-scaffolding
description: "Use when creating or moving exercise directories with sections, problems, solutions and explainers that must pass linting."
user-invocable: false
capabilities:
  inputs:
    - name: plan
      type: string
      required: true
      description: The exercise plan (sections, exercises, variants) to scaffold.
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill produces expected output format
      - All preconditions are met before execution
    timeout: 120
---

# Scaffold exercises

Asked to do the whole job (not loaded only for its rules): run `../../workflows/use-case-scaffold-exercises.yml` (from this skill's folder) in `depends_on` order; a step naming this skill means these rules.

Create exercise directory structures with sections, problems, solutions, and explainers that pass linting.

## Directory naming

- **Sections**: `XX-section-name/` inside `exercises/`
- **Exercises**: `XX.YY-exercise-name/` inside a section
- Names are dash-case (lowercase, hyphens)

## Exercise variants

Each exercise needs at least one of these subfolders:

- `problem/` - student workspace with TODOs
- `solution/` - reference implementation
- `explainer/` - conceptual material, no TODOs

## Required files

Each subfolder needs a `readme.md` that is not empty and has no broken links. If the subfolder has code, it also needs a `main.ts` (>1 line); readme-only exercises are fine for stubs.

## Workflow

1. **Parse the plan** - extract section names, exercise names, and variant types.
2. **Create directories** - `mkdir -p` for each path.
3. **Create stub readmes** - one `readme.md` per variant folder with a title and description.
4. **Run lint** to validate.
5. **Fix any errors** until lint passes.

Move or rename exercises with `git mv` (not `mv`) to preserve history, update the numeric prefix to maintain order, and re-run lint after moves.
