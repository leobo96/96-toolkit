# Registry

The only place an alias is bound to a plugin. A plugin's text says "the `<alias>` dependency"; this table says which plugin and whether it is required.

- **capability**: another plugin does the work (a role, a gate, a workflow). The alias is the intent; the row names the plugin and the interface that serves it — the agent, for a role module (dispatch or impersonate it; it picks its own lane), or the skill or port, for a library module. Module kinds are declared in `modules.md`. A caller declares intent and preconditions, never a section inside the target.
- **knowledge**: rules the caller loads into its own context. The row names the plugin and the exact skill. Most knowledge aliases resolve into `shared` (conduct, handoff, routing, role-playing and more) and ten of eleven plugins use some of them. That is expected and is not a declared dependency: a plugin uses an alias by name, and the registry can rebind it.

| Alias | Type | Plugin | Name | Need |
|---|---|---|---|---|
| `agent-conduct` | knowledge | `session` | `agent-behavior-rules` | optional |
| `artifact-publishing` | capability | `integrations` | `artifact-port` | optional |
| `authentication` | knowledge | `engineering` | `auth` | optional |
| `branch-retargeting` | capability | `platform` | `platform` | optional |
| `branch-workflow` | capability | `platform` | `platform` | optional |
| `bug-diagnosis` | knowledge | `qa` | `debug-bug-fix-verification` | optional |
| `browser` | capability | `integrations` | `browser-port` | optional |
| `change-propagation` | capability | `platform` | `platform` | optional |
| `claude-artifact` | capability | `integrations` | `artifact-claude` | optional |
| `code-reviewer` | capability | `engineering` | `eng-reviewer` | optional |
| `coder` | capability | `engineering` | `eng` | optional |
| `component-extraction` | capability | `engineering` | `eng` | optional |
| `convention-audit` | capability | `engineering` | `eng-reviewer` | optional |
| `copy-build` | capability | `copywriting` | `copywriter-builder` | optional |
| `copy-review` | capability | `copywriting` | `copywriter-reviewer` | optional |
| `data-migration` | capability | `platform` | `platform` | optional |
| `designer` | capability | `ui-design` | `ui-design-builder` | optional |
| `design-context` | knowledge | `visual` | `visual-design` | optional |
| `design-model` | knowledge | `visual` | `design-md-model` | optional |
| `design-critique` | knowledge | `ui-design` | `ui-critique-review` | optional |
| `design-reviewer` | capability | `ui-design` | `ui-design-reviewer` | optional |
| `design-repository` | knowledge | `integrations` | `design-repository-port` | optional |
| `design-repository-refero` | capability | `integrations` | `design-repository-refero` | optional |
| `design-repository-mobbin` | capability | `integrations` | `design-repository-mobbin` | optional |
| `docs-policy` | knowledge | `documentation` | `docs-governance` | optional |
| `error-monitor` | capability | `integrations` | `error-monitor-port` | optional |
| `handoff` | knowledge | `documentation` | `handoff` | optional |
| `interface-copy` | knowledge | `ui-design` | `ui-copy-rules` | optional |
| `issue-creation` | capability | `product-research` | `product-researcher` | optional |
| `launch-readiness` | capability | `qa` | `qa` | optional |
| `library-docs` | capability | `integrations` | `library-docs-port` | optional |
| `opendesign-artifact` | capability | `integrations` | `artifact-opendesign` | optional |
| `local-artifact` | capability | `integrations` | `artifact-local` | optional |
| `local-servers` | knowledge | `dev-ex` | `dev-servers` | optional |
| `owner-preferences` | knowledge | `session` | `preferences` | optional |
| `pipeline-repair` | capability | `qa` | `qa` | optional |
| `platform-operator` | capability | `platform` | `platform` | optional |
| `pr-readiness` | capability | `platform` | `platform` | optional |
| `pre-work-checks` | capability | `platform` | `platform` | optional |
| `prototype-gate` | capability | `ui-design` | `prototype-before-plan` | optional |
| `product-manager` | capability | `product-research` | `product-researcher` | optional |
| `product-flow` | knowledge | `product-research` | `use-case-product-flow-coordination` | optional |
| `product-context` | knowledge | `product-research` | `init-product-context` | optional |
| `maintainer` | capability | `management` | `manager-entry` | optional |
| `promotion` | capability | `platform` | `platform` | optional |
| `quality-assurance` | capability | `qa` | `qa` | optional |
| `quality-gate` | capability | `qa` | `qa` | optional |
| `registry` | knowledge | `management` | `composition-root` | required |
| `repo-vocabulary` | knowledge | `integrations` | `vocabulary-port` | required |
| `vocabulary-adapters` | knowledge | `integrations` | `vocabulary-adapters` | optional |
| `analytics` | capability | `integrations` | `analytics-port` | optional |
| `role-playing` | knowledge | `management` | `impersonate-role` | optional |
| `router` | capability | `management` | `manager-entry` | optional |
| `routing` | knowledge | `management` | `routing` | optional |
| `airtable` | capability | `integrations` | `tables-airtable` | optional |
| `intercom` | capability | `integrations` | `support-inbox-intercom` | optional |
| `launchdarkly` | capability | `integrations` | `feature-flags-launchdarkly` | optional |
| `linear` | capability | `integrations` | `tracker-linear` | optional |
| `sentry` | capability | `integrations` | `error-monitor-sentry` | optional |
| `slack` | capability | `integrations` | `chat-slack` | optional |
| `posthog` | capability | `integrations` | `analytics-posthog` | optional |
| `satellite-app-handoff` | capability | `platform` | `platform` | optional |
| `secure-coding` | knowledge | `engineering` | `security-rules` | optional |
| `security-assurance` | capability | `security` | `security` | optional |
| `security-gate` | capability | `security` | `security` | optional |
| `serverless-hosting` | knowledge | `engineering` | `serverless-backend` | optional |
| `shipping` | capability | `platform` | `platform` | optional |
| `slide-design` | knowledge | `visual` | `slide-design-rules` | optional |
| `spec-driven-coding` | knowledge | `engineering` | `coder-spec-driven` | optional |
| `support-inbox` | capability | `integrations` | `support-inbox-port` | optional |
| `team-messaging` | knowledge | `documentation` | `write-team-messages` | optional |
| `test-strategy` | knowledge | `qa` | `test-architecture-rules` | optional |
| `tracker` | capability | `integrations` | `tracker-port` | optional |
| `typed-language-rules` | knowledge | `engineering` | `typescript-rules` | optional |
| `urgent-fix` | capability | `platform` | `platform` | optional |
| `user-journey-check` | capability | `qa` | `qa` | optional |
| `visual-color` | knowledge | `visual` | `color-rules` | optional |
| `visual-foundations` | knowledge | `visual` | `foundations-rules` | optional |
| `visual-review` | knowledge | `visual` | `visual-critique-review` | optional |
| `visual-typography` | knowledge | `visual` | `typography-rules` | optional |
| `web-design` | knowledge | `visual` | `web-design-rules` | optional |
| `wiki-curation` | knowledge | `documentation` | `curate-wiki` | optional |
| `wiki-guidelines` | knowledge | `documentation` | `wiki-guidelines` | optional |

Names that stay literal because the harness needs them: an agent's `skills:` preload, hook scripts, templates and config values, and the commands. A slash command needs a fixed target, so each command names the skill it aliases. A command lives in the `commands/` folder of the plugin that owns the capability.

Commands by plugin:

- `dev-ex`: `add-rule`, `add-skills-to-organization`, `find-enforcement-opportunities`, `session-prompt-audit`.
- `documentation`: `curate-wiki`.
- `engineering`: `extract-components`.
- `session`: `auq`, `main`, `whats-next`.
- `product-research`: `create-tracker-issue`, `init-product`, `plan-my-cycle`.
- `release`: `backport`, `hotfix`, `promote`, `retarget-branch`, `ship`.
- `triage`: `triage-dependabot`, `triage-inbox`, `triage-pr-comments`, `triage-sentry-nonprod`, `triage-sentry-prod`.
