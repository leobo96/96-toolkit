# Registry

The only place an alias is bound to a plugin. A plugin's text says "the `<alias>` dependency"; this table says which plugin and whether it is required.

- **capability**: another plugin does the work (a role, a gate, a workflow). The alias is the intent; the row names the plugin and the interface that serves it — the agent, for a role module (dispatch or impersonate it; it picks its own lane), or the skill or port, for a library module. Module kinds are declared in `modules.md`. A caller declares intent and preconditions, never a section inside the target.
- **knowledge**: rules the caller loads into its own context. The row names the plugin and the exact skill. Most knowledge aliases resolve into `shared` (conduct, handoff, routing-doing, role-playing and more) and ten of eleven plugins use some of them. That is expected and is not a declared dependency: a plugin uses an alias by name, and the registry can rebind it.

| Alias | Type | Plugin | Name | Need |
|---|---|---|---|---|
| `agent-conduct` | knowledge | `session` | `agent-behavior-rules` | optional |
| `artifact-publishing` | capability | `integrations` | `artifact-port` | optional |
| `authentication` | knowledge | `engineering` | `auth-rules` | optional |
| `branch-retargeting` | capability | `platform` | `platform` | optional |
| `branch-workflow` | capability | `platform` | `platform` | optional |
| `bug-diagnosis` | knowledge | `qa` | `verification-bug-fixing` | optional |
| `browser` | capability | `integrations` | `browser-port` | optional |
| `change-propagation` | capability | `platform` | `platform` | optional |
| `claude-artifact` | capability | `integrations` | `artifact-claude-generating` | optional |
| `code-reviewer` | capability | `engineering` | `eng-reviewer` | optional |
| `coder` | capability | `engineering` | `eng` | optional |
| `component-extraction` | capability | `engineering` | `eng` | optional |
| `convention-audit` | capability | `engineering` | `eng-reviewer` | optional |
| `copy-build` | capability | `copywriting` | `copywriter-builder` | optional |
| `copy-review` | capability | `copywriting` | `copywriter-reviewer` | optional |
| `data-migration` | capability | `platform` | `platform` | optional |
| `designer` | capability | `ui-design` | `mockup-builder` | optional |
| `design-context` | knowledge | `visual` | `visual-designing` | optional |
| `design-model` | knowledge | `visual` | `model-designing` | optional |
| `design-critique` | knowledge | `ui-design` | `ui-critiquing` | optional |
| `design-reviewer` | capability | `ui-design` | `mockup-reviewer` | optional |
| `prototype-review` | capability | `ui-design` | `prototype-reviewer` | optional |
| `design-repository` | knowledge | `integrations` | `design-repository-port` | required |
| `refero-design-repo` | capability | `integrations` | `refero-design-repo` | optional |
| `mobbin-design-repo` | capability | `integrations` | `mobbin-design-repo` | optional |
| `docs-policy` | knowledge | `documentation` | `docs-rules` | optional |
| `error-monitor` | capability | `integrations` | `error-monitor-port` | optional |
| `feature-evidence` | knowledge | `product-research` | `feature-evidence-gathering` | optional |
| `handoff` | knowledge | `documentation` | `handoff-giving` | optional |
| `interface-copy` | knowledge | `ui-design` | `ui-copy-rules` | optional |
| `issue-creation` | capability | `product-research` | `product-researcher` | optional |
| `launch-readiness` | capability | `qa` | `qa` | optional |
| `library-docs` | capability | `integrations` | `library-docs-port` | optional |
| `opendesign-artifact` | capability | `integrations` | `opendesign-artifact` | optional |
| `local-artifact` | capability | `integrations` | `artifact-local-serving` | optional |
| `owner-preferences` | knowledge | `session` | `preferences-reading` | optional |
| `plan-gate` | knowledge | `product-research` | `plan-braining` | optional |
| `completion-evidence` | knowledge | `dev-ex` | `verification-before-completing` | optional |
| `ui-check` | knowledge | `qa` | `ui-done-rules` | optional |
| `pipeline-repair` | capability | `qa` | `qa` | optional |
| `platform-operator` | capability | `platform` | `platform` | optional |
| `pr-readiness` | capability | `platform` | `platform` | optional |
| `pre-work-checks` | capability | `platform` | `platform` | optional |
| `prototype-gate` | capability | `ui-design` | `prototype-planning` | optional |
| `product-manager` | capability | `product-research` | `product-researcher` | optional |
| `product-flow` | knowledge | `product-research` | `issue-tracker-creating` | optional |
| `product-context` | knowledge | `product-research` | `product-context-initializing` | optional |
| `maintainer` | capability | `management` | `manager-entry` | optional |
| `promotion` | capability | `platform` | `platform` | optional |
| `quality-assurance` | capability | `qa` | `qa` | optional |
| `quality-gate` | capability | `qa` | `qa` | optional |
| `registry` | knowledge | `management` | `roots-composing` | required |
| `repo-vocabulary` | knowledge | `integrations` | `vocabulary-port` | required |
| `adapters-vocabulary` | knowledge | `integrations` | `adapters-vocabulary` | optional |
| `analytics` | capability | `integrations` | `analytics-port` | optional |
| `role-playing` | knowledge | `management` | `role-impersonating` | optional |
| `router` | capability | `management` | `manager-entry` | optional |
| `routing-doing` | knowledge | `management` | `routing-doing` | optional |
| `airtable` | capability | `integrations` | `airtable-tables` | optional |
| `intercom` | capability | `integrations` | `intercom-support` | optional |
| `launchdarkly` | capability | `integrations` | `launchdarkly-flags` | optional |
| `linear` | capability | `integrations` | `linear-tracker` | optional |
| `sentry` | capability | `integrations` | `sentry-monitoring` | optional |
| `slack` | capability | `integrations` | `slack-chatting` | optional |
| `posthog` | capability | `integrations` | `posthog-analytics` | optional |
| `satellite-app-handoff` | capability | `platform` | `platform` | optional |
| `secure-coding` | knowledge | `engineering` | `security-rules` | optional |
| `security-assurance` | capability | `security` | `security` | optional |
| `security-gate` | capability | `security` | `security` | optional |
| `serverless-hosting` | knowledge | `engineering` | `serverless-rules` | optional |
| `shipping` | capability | `platform` | `platform` | optional |
| `slide-deck` | knowledge | `documentation` | `slide-artifact-creating` | optional |
| `slide-design` | knowledge | `visual` | `slide-design-rules` | optional |
| `spec-driven-coding` | knowledge | `engineering` | `spec-driven-coding` | optional |
| `support-inbox` | capability | `integrations` | `support-inbox-port` | optional |
| `team-messaging` | knowledge | `documentation` | `team-message-writing` | optional |
| `test-strategy` | knowledge | `qa` | `test-architecture-rules` | optional |
| `tracker` | capability | `integrations` | `tracker-port` | optional |
| `ux-audit` | knowledge | `ui-design` | `current-ux-auditing` | optional |
| `typed-language-rules` | knowledge | `engineering` | `typescript-rules` | optional |
| `urgent-fix` | capability | `platform` | `platform` | optional |
| `user-journey-check` | capability | `qa` | `qa` | optional |
| `visual-color` | knowledge | `visual` | `color-rules` | optional |
| `visual-foundations` | knowledge | `visual` | `foundations-rules` | optional |
| `visual-review` | knowledge | `visual` | `visual-critiquing` | optional |
| `visual-typography` | knowledge | `visual` | `typography-rules` | optional |
| `web-design` | knowledge | `visual` | `web-design-rules` | optional |
| `wiki-curation` | knowledge | `documentation` | `wiki-curating` | optional |
| `wiki-rules` | knowledge | `documentation` | `wiki-rules` | optional |
| `ux-patterns` | knowledge | `ui-design` | `ux-rules` | optional |
| `motion-rules` | knowledge | `ui-design` | `ui-motion-rules` | optional |
| `diagrams` | knowledge | `visual` | `diagram-designing` | optional |
| `support-articles` | knowledge | `documentation` | `support-article-writing` | optional |
| `decision-page` | knowledge | `documentation` | `decision-artifact-creating` | optional |
| `intercom-adapter` | knowledge | `integrations` | `intercom-support` | optional |

Names that stay literal because the harness needs them: an agent's `skills:` preload, hook scripts, templates and config values, and the commands. A slash command needs a fixed target, so each command names the skill it aliases. A command lives in the `commands/` folder of the plugin that owns the capability.

Commands, all in `admin`:

- `admin`: `add-rule`, `auq`, `audit-prompts`, `backport`, `create-tracker-issue`, `create-web-page`, `curate-wiki`, `extract-components`, `find-enforcement-opportunities`, `init-design`, `init-product`, `write-plan`, `plan-my-cycle`, `product-discovery`, `promote`, `redesign-brief`, `refresh-web-page`, `retarget-branch`, `ship`, `triage-dependabot`, `triage-inbox`, `triage-pr-comments`, `triage-sentry-nonprod`, `triage-sentry-prod`, `create-slides-artifact`, `decision-artifact`, `handoff`, `refresh-site-ui`, `wizard`, `scaffold-exercises`, `resume-e2e-audit`, `declutter-cleanup`, `dev-servers`, `feature-map`, `monorepo-health-check`, `bugfix`, `create-feature`, `refactor`, `run-idea-to-prd`, `write-docs`, `link-satellite-app`.
