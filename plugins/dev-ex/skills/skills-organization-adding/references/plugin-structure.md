# Plugin structure conventions

- 13 plugins under `plugins/`, 68 unique skills, zero symlinks, zero duplicates.
- No symlinks, no duplication — each skill is self-contained in exactly one plugin; shared skills go to common/coding-common/design-common.
- Plugin naming: `leo-[eng-role]-[use-case-step]`.
- Plugin membership is declared by location, not by name prefix.
- One skill per folder.
- Skill, agent, hook and script names carry no brand prefix: `<skill-name>`, not `<plugin-name>-<skill-name>`. The brand lives in the marketplace namespace (`96-toolkit`) and the plugin `displayName` labels.