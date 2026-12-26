---
name: command-skill-aliasing
description: Use when converting a user-invoked command into a skill with an alias command.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Move command to skill with alias command

## When to use

A user-invoked command that needs implementation lives as a skill in its role's plugin, with a command in the `admin` plugin so existing slash-name invocations keep working.

**Not every skill needs a command alias.** Skills that are only invoked by agents (preloaded or called via the Skill tool) stay as skills with no command wrapper. Only create an alias command when there's an existing user-facing slash name that needs a skill backing it.

## Prerequisites

- Target plugin exists (for example the product manager, the maintainer, the developer experience agent or the platform operator)
- The command folder exists under `plugins/admin/commands/<command>/`
- `scripts/renames.tsv` is writable

## Steps

### 1. Move the command folder to skills

```bash
git mv plugins/<owner-plugin>/commands/<name> plugins/<target-plugin>/skills/<skill>
```

`<skill>` is the technique's `<noun>-<verb-ing>` name. A job with several steps is not a skill: it becomes the workflow of step 3, and only its rules move to a skill.

Move all contents: `SKILL.md`, `references/`, `scripts/`.

### 2. Remove `disable-model-invocation` from the skill

In `plugins/<target-plugin>/skills/<name>/SKILL.md`, delete the line:

```
disable-model-invocation: true
```

Skills do not set this flag; only user-invoked commands do.

### 3. Create the command (only if the name was user-invoked)

`plugins/admin/commands/<command>/SKILL.md`, where `<command>` is a short phrase with no `-ing` word (see `skills-naming-rules`):

```yaml
---
name: <command>
description: Use when <purpose>.
argument-hint: <hint>
disable-model-invocation: true
---

Run the `use-case-<command>` workflow of the `<plugin>` plugin with this argument: $ARGUMENTS
Read `workflows/use-case-<command>.yml` in that plugin's folder, taken from `claude plugin list --json` (`installPath`).
If the plugin is not installed, say that it must be and stop.
```

In the owning plugin add `workflows/use-case-<command>.yml`, naming its rules skill under `depends_on`, and link the workflow from that rules skill. No `use-case-` skill is created. `tests/run.sh` checks all of it.

### 4. Update `plugin-reorganization-plan.md`

Update the skill→plugin mapping table row for `<name>` to point to its new plugin and role/step:

| `<name>` | `<target-plugin>` | `<Role> · <Step>` |

### 5. Update cross-references

Update any docs, agent files, or other SKILL.md files that reference the command by its old command-path location. Skill names don't change, so name references stay valid — only folder paths and descriptions need review.

### 6. Verify idempotency

```bash
python3 scripts/apply-renames.py plugins tests README.md CHANGELOG.md docs/raw_sources/layout.md docs/raw_sources/skills.md docs/raw_sources/repo-values.md docs/raw_sources/settings.md docs/raw_sources/companions.md docs/raw_sources/contributing docs/raw_sources/enforcement.md --dry-run
```

Must print `0 change(s) (dry run)`.

### 7. Run verification tests

```bash
source tests/lib.sh
source tests/cases/01-skills-frontmatter-and-plannix.sh   # SKILL.md name matches folder
source tests/cases/03-rename-dictionary-is-fully-applied.sh       # rename dict idempotent
source tests/cases/07-marketplace-manifest.sh                      # marketplace in sync
source tests/cases/23-references-resolve.sh                        # all references resolve
```

All must pass.

### 8. Commit

Commit all changes together.

## Commands that stay as commands (no skill)

None today: every command in a plugin's `commands/` folder is an alias. A user-invoked-only command with no corresponding skill would stay a command without an alias and be listed here.
