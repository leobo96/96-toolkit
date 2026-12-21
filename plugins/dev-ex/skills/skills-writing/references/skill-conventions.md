# Skill conventions

- Rules are folded into proper skills, not separate always-loaded rules files.
- Commands live in the `commands/` folder of the plugin that owns the capability, not in `skills/`; commands carry `disable-model-invocation: true` and are thin aliases pointing at the skill that holds the rules.
- Resume/cover-letter skills belong in the personal-life plugin, not the config plugin.