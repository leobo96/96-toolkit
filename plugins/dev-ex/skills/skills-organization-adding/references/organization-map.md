# Organization map

Build the map from the repo, never from memory: plugins and agents change.

1. Plugins: `ls plugins`; for each, read `plugins/<plugin>/.claude-plugin/plugin.json` (`description`) and list `plugins/<plugin>/skills`.
2. Agents: `plugins/<plugin>/agents/*.md`; read the frontmatter `description` and `skills:` list.
3. Roles: read the `agent-behavior-rules` skill (product vs platform lanes) and the routing-doing table of the `routing-doing` dependency.
4. Naming and types: the `skills-naming-rules` skill.
5. Commands: thin entries in the `admin` plugin, each loading a `use-case-` skill.

Output a compact table: plugin, lane, agents, skill count.
