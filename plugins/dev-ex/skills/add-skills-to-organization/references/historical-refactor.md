# Historical refactor: 96-toolkit repo (now 96-toolkit)

- Repo: `/Users/leobo/Desktop/Repos/96-toolkit` (symlinked to `96-toolkit`), commit `1d6763c` (main)
- Policy/exec refactor complete: 21 skills across leo-coding-plugin and leo-analysis-plugin, 352 tests pass, 0 failed
- `leo-policy-exec-refactor` skill documents the analysis/execution process
- Remaining `${CLAUDE_PLUGIN_ROOT}` only in explanatory text (leo-policy-exec-refactor) and separate orchestrator-helpers plugin
- Plugin split: brain/orchestrator (pending), hand/coding (leo-coding-plugin), design (leo-design-plugin, empty), codebase-health expert (leo-analysis-plugin: leo-declutter + leo-conventions-review + leo-monorepo-and-dependencies)
- Personal-life plugin is separate repo