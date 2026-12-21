# Repo organization: screaming architecture and feature slices

The owner's standing preference for how plugins and skills are laid out. Placement (mode 1) scores against it.

## Rules

1. **Screaming.** A plugin name and its folder listing say what the capability is for (a testing, security or release plugin), never how it is built (a shared, misc, infra or domain plugin). A newcomer reading `plugins/` and `plugins/<x>/skills/` learns the product's capabilities, not the framework's layers.
2. **Feature slice.** One capability = one slice: its skills, references, scripts, evals, commands, agent and hooks live together under one plugin. Changing a capability touches one plugin, not a layer in five.
3. **Layers are a dependency rule, not folders.** Ports, adapters, workflows, souls and guards are roles a slice plays. They sit inside the slice they serve; only a truly cross-slice contract (a port with two or more consumers) gets its own plugin.
4. **One home, no cross-slice reach.** A slice depends on another through its public skill name or registry alias, never by reading its `references/`. A second consumer of a rule references the owner; it never copies.
5. **No grab-bag.** A plugin that cannot be named by one capability is split. Names carry no brand or layer prefix (`<skill-name>`, not `<plugin>-<skill-name>`), and a folder's contents match its name.
6. **Machinery stays out of the way.** Cross-repo plumbing (adapters, hooks, souls, registry) is the only legitimate "technical" grouping, and it is named for what it adapts.

## Placement checks

Before placing or moving a skill, answer:

- Which one capability does this skill belong to? Name it in one noun phrase.
- Would a reader of `plugins/<plugin>/skills/` expect it there?
- Does it share a rule with a skill in another plugin? If so, which owns the rule?
- Is the plugin a feature slice or a technical layer? A layer needs a reason in one line.

Conflicts go through ask-user, recommended option first.

## Traps found by adversarial review, and how to avoid them

Check these at the start of any new plugin, skill or move, not after the layout has grown.

| Trap | How it shows up | Guideline |
|---|---|---|
| Layer folders | Top-level plugins named for a technical role (contracts, implementations, personas, workflows, hooks). One capability is spread across four or five of them, so one change touches all. | Put a capability's workflow, skills, agent, command and guard in one slice. Split out a layer only when two or more slices consume it. |
| Grab-bag plugin | A "common" or "admin" plugin with unrelated skills (release, triage, rules, init, helpers). | Name the plugin by one capability. If the name needs "and" or "misc", split it. A skill with no home is a sign of a missing slice. |
| Empty shell | A plugin with a manifest and no skills, kept for a concept. | Delete it, or give it its first skill in the same change. |
| Brand or layer prefix | Skills named after their plugin or layer (`<plugin>-<skill>`, `<layer>-<skill>`), which restates the folder and breaks the naming rule. | Name the skill for the capability; the folder already says the plugin. Rename a prefix when you touch it. |
| Two homes | The same job exists as a command, a skill and a workflow step, or the same skill exists in two plugins, and they drift apart. | One home per job. Commands are thin aliases to it. A second consumer references the owner by name. |
| Hidden hub | A central alias table that every slice depends on, so no slice can be read or moved alone. | Keep the table as a lookup only. A slice names its dependencies in its own manifest and never reads another slice's references. |
| Count drift | Two folders meant to mirror each other (skills and their aliases) gain or lose entries separately. | Add a test that lists both and fails on a difference. |
| Role named as a skill | A skill named for a person or role instead of a capability. | Name it for what it does. A role is an agent plus its persona skill. |
| Skill named like an alias or a common word | A rename drops a prefix and leaves the bare capability name. The registry already uses that word as an alias, and prose uses it too, so the name scan flags every mention and a word-mode rename cannot tell skill from prose. | Never name a skill as a registry alias or a plain word: use `<capability>-<role or host>`, for example a contract named `<capability>-port` and an adapter named `<capability>-<host>`. Rename from the hyphenated old name, never from the bare word. |
| Renaming under another session's edits | A bulk rename rewrites files someone else has open, and the old text cannot be restored from the new. | Save the other work's files before a bulk rename, rename, then stage only your own files by explicit path (blob versions for mixed files). |
| Layout by habit | Putting a new item where similar ones already sit, without asking which capability it serves. | Answer the placement checks first. Existing neighbours are evidence, not a reason. |

## Start-of-work routine

1. Name the capability in one noun phrase. If it needs two, there are two slices.
2. List what the slice needs: workflow, skills, agent, command, guard, evals. Create them together under one plugin.
3. Before adding a plugin, show that no existing one can hold it as a slice.
4. After any move, run the repo's checks: mirror lists, alias and registry rows, and no plugin naming another.
5. Record a deliberate layer or grab-bag exception in one line next to the plugin, or remove it.
