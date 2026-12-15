---
name: leo-composition-root
description: Use when you meet "the `<alias>` dependency" in any leo plugin and need the module and skill or agent it stands for, what to do when it is not installed, or when adding a dependency; also to see how the modules compose.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: leo-port-vocabulary
      reason: References leo-port-vocabulary in skill body
    - skill: leo-domain-management
      reason: References leo-domain-management in skill body
    - skill: leo-domain-ports
      reason: References leo-domain-ports in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Composition root

A **module is a plugin**. A module refers only to itself and depends only on this registry. When one of its skills or agents needs something from another module, it says "the `<alias>` dependency", and the alias is defined in exactly one place: the registry table in `leo-domain-management` (`registry.md`). That table maps the alias to the other module and the skill or agent used, and says whether it is required or optional. The repo vocabulary (`leo-port-vocabulary`) lives in `leo-domain-ports` too, so the one required alias, `repo-vocabulary`, resolves there.

This skill is the map of the whole: `modules.md` in `leo-domain-management` describes what every module provides, and `registry.md` there resolves aliases. It holds no rule of its own about any module.

## How to resolve a dependency
1. Open `registry.md` in `leo-domain-management` and find the alias; its Type says how to resolve it.
2. **capability**: the row names the owning plugin and the agent or skill; dispatch the agent or load the skill. **knowledge**: the row names the skill; load it.
3. Not installed: apply the row's Need (optional: say which dependency is missing, skip the step, continue; required: stop and ask).

## Rules
- **Refer to yourself only.** Outside this plugin, a plugin's text names no other plugin, skill or agent; it uses aliases. A test (`tests/cases/34`) fails when it does.
- **One table.** An alias is defined in `registry.md` in `leo-domain-management` or not at all; a new alias is added there first.
- **Hierarchy stays in the architecture doc.** Who directs whom (the tech lead's direct reports and the product roles) is in `ARCHITECTURE.md`; this skill only describes composition.
- **Exact names stay where the harness needs them:** an agent's `skills:` preload, the leo-admin commands, hook scripts, templates and config values. The registry lists the commands; `tests/registry-name-allowlist.txt` lists the file-level exceptions, each with a reason.
