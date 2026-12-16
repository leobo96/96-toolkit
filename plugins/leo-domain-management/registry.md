# Registry

The only place an alias is bound to a plugin. A plugin's text says "the `<alias>` dependency"; this table says which plugin and whether it is required.

- **capability**: another plugin does the work (a role, a gate, a workflow). The alias is the intent; the row names the plugin and the interface that serves it — the agent, for a role module (dispatch or impersonate it; it picks its own lane), or the skill or port, for a library module. Module kinds are declared in `modules.md`. A caller declares intent and preconditions, never a section inside the target.
- **knowledge**: rules the caller loads into its own context. The row names the plugin and the exact skill. Most knowledge aliases resolve into `leo-shared` (conduct, handoff, routing, role-playing and more) and ten of eleven plugins use some of them. That is expected and is not a declared dependency: a plugin uses an alias by name, and the registry can rebind it.

| Alias | Type | Plugin | Name | Need |
|---|---|---|---|---|
| `agent-conduct` | knowledge | `leo-domain-management` | `leo-agent-behavior-rules` | optional |
| `artifact-publishing` | capability | `leo-infra-adapters` | `leo-adapters-claude-artifact` | optional |
| `authentication` | knowledge | `leo-domain-engineering` | `leo-product-eng-auth` | optional |
| `branch-retargeting` | capability | `leo-infra-souls` | `leo-platform` | optional |
| `branch-workflow` | capability | `leo-infra-souls` | `leo-platform` | optional |
| `bug-diagnosis` | knowledge | `leo-domain-qa` | `leo-debug-bug-fix-verification` | optional |
| `change-propagation` | capability | `leo-infra-souls` | `leo-platform` | optional |
| `code-reviewer` | capability | `leo-infra-souls` | `leo-eng-reviewer` | optional |
| `coder` | capability | `leo-infra-souls` | `leo-eng` | optional |
| `component-extraction` | capability | `leo-infra-souls` | `leo-eng` | optional |
| `convention-audit` | capability | `leo-infra-souls` | `leo-eng-reviewer` | optional |
| `copy-build` | capability | `leo-domain-copywriting` | `leo-copy-building` | optional |
| `copy-review` | capability | `leo-domain-copywriting` | `leo-copy-reviewing` | optional |
| `data-migration` | capability | `leo-infra-souls` | `leo-platform` | optional |
| `designer` | capability | `leo-infra-souls` | `leo-ui-design-builder` | optional |
| `design-context` | knowledge | `leo-domain-visual` | `leo-visual-design` | optional |
| `design-model` | knowledge | `leo-domain-visual` | `leo-design-md-model` | optional |
| `design-critique` | knowledge | `leo-domain-ui-design` | `leo-ui-critique-review` | optional |
| `design-reviewer` | capability | `leo-infra-souls` | `leo-ui-design-reviewer` | optional |
| `docs-policy` | capability | `leo-domain-documentation` | `leo-docs-governance` | optional |
| `error-monitor` | capability | `leo-infra-ports` | `leo-port-error-monitor` | optional |
| `handoff` | knowledge | `leo-common` | `leo-handoff` | optional |
| `interface-copy` | knowledge | `leo-domain-ui-design` | `leo-ui-copy-rules` | optional |
| `issue-creation` | capability | `leo-infra-souls` | `leo-ux-researcher` | optional |
| `launch-readiness` | capability | `leo-infra-souls` | `leo-qa` | optional |
| `library-docs` | capability | `leo-infra-ports` | `leo-port-library-docs` | optional |
| `local-servers` | knowledge | `leo-common` | `leo-dev-servers` | optional |
| `owner-preferences` | knowledge | `leo-infra-administration` | `leo-preferences` | optional |
| `pipeline-repair` | capability | `leo-infra-souls` | `leo-qa` | optional |
| `platform-operator` | capability | `leo-infra-souls` | `leo-platform` | optional |
| `pr-readiness` | capability | `leo-infra-souls` | `leo-platform` | optional |
| `pre-work-checks` | capability | `leo-infra-souls` | `leo-platform` | optional |
| `product-manager` | capability | `leo-infra-souls` | `leo-ux-researcher` | optional |
| `product-flow` | capability | `leo-application` | `leo-use-case-product-flow-coordination` | optional |
| `product-context` | knowledge | `leo-domain-product-research` | `leo-init-product-context` | optional |
| `maintainer` | capability | `leo-infra-souls` | `leo-manager-entry` | optional |
| `promotion` | capability | `leo-infra-souls` | `leo-platform` | optional |
| `quality-assurance` | capability | `leo-infra-souls` | `leo-qa` | optional |
| `quality-gate` | capability | `leo-infra-souls` | `leo-qa` | optional |
| `registry` | knowledge | `leo-domain-management` | `leo-composition-root` | required |
| `repo-vocabulary` | knowledge | `leo-infra-ports` | `leo-port-vocabulary` | required |
| `adapters-vocabulary` | knowledge | `leo-infra-adapters` | `leo-adapters-vocabulary` | optional |
| `analytics` | capability | `leo-infra-ports` | `leo-port-analytics` | optional |
| `role-playing` | knowledge | `leo-domain-management` | `leo-impersonate-role` | optional |
| `router` | capability | `leo-infra-souls` | `leo-manager-entry` | optional |
| `routing` | knowledge | `leo-domain-management` | `leo-routing` | optional |
| `airtable` | capability | `leo-infra-adapters` | `leo-adapters-airtable` | optional |
| `intercom` | capability | `leo-infra-adapters` | `leo-adapters-intercom` | optional |
| `launchdarkly` | capability | `leo-infra-adapters` | `leo-adapters-launchdarkly` | optional |
| `linear` | capability | `leo-infra-adapters` | `leo-adapters-linear` | optional |
| `sentry` | capability | `leo-infra-adapters` | `leo-adapters-sentry` | optional |
| `slack` | capability | `leo-infra-adapters` | `leo-adapters-slack` | optional |
| `posthog` | capability | `leo-infra-adapters` | `leo-adapters-posthog` | optional |
| `satellite-app-handoff` | capability | `leo-infra-souls` | `leo-platform` | optional |
| `secure-coding` | knowledge | `leo-domain-engineering` | `leo-product-eng-security-rules` | optional |
| `security-assurance` | capability | `leo-infra-souls` | `leo-security` | optional |
| `security-gate` | capability | `leo-infra-souls` | `leo-security` | optional |
| `serverless-hosting` | knowledge | `leo-domain-engineering` | `leo-product-eng-serverless-backend` | optional |
| `shipping` | capability | `leo-infra-souls` | `leo-platform` | optional |
| `slide-design` | knowledge | `leo-domain-visual` | `leo-slide-design-rules` | optional |
| `spec-driven-coding` | knowledge | `leo-domain-engineering` | `leo-product-eng-coder-spec-driven` | optional |
| `support-inbox` | capability | `leo-infra-ports` | `leo-port-support-inbox` | optional |
| `team-messaging` | knowledge | `leo-common` | `leo-write-team-messages` | optional |
| `test-strategy` | knowledge | `leo-domain-qa` | `leo-test-architecture-rules` | optional |
| `tracker` | capability | `leo-infra-ports` | `leo-port-tracker` | optional |
| `typed-language-rules` | knowledge | `leo-domain-engineering` | `leo-product-eng-typescript-rules` | optional |
| `urgent-fix` | capability | `leo-infra-souls` | `leo-platform` | optional |
| `user-journey-check` | capability | `leo-infra-souls` | `leo-qa` | optional |
| `visual-color` | knowledge | `leo-domain-visual` | `leo-color-rules` | optional |
| `visual-foundations` | knowledge | `leo-domain-visual` | `leo-foundations-rules` | optional |
| `visual-review` | knowledge | `leo-domain-visual` | `leo-visual-critique-review` | optional |
| `visual-typography` | knowledge | `leo-domain-visual` | `leo-typography-rules` | optional |
| `web-design` | knowledge | `leo-domain-visual` | `leo-web-design-rules` | optional |
| `wiki-curation` | capability | `leo-infra-administration` | `leo-curate-wiki` | optional |
| `wiki-guidelines` | knowledge | `leo-domain-documentation` | `leo-wiki-guidelines` | optional |

Names that stay literal because the harness needs them: an agent's `skills:` preload, hook scripts, templates and config values, and the `leo-admin` commands. A slash command needs a fixed target, so each command names the skill it aliases.

`leo-admin` commands: `leo-add-rule`, `leo-add-skills-to-organization`, `leo-backport`, `leo-create-tracker-issue`, `leo-curate-wiki`, `leo-extract-components`, `leo-find-enforcement-opportunities`, `leo-hotfix`, `leo-init-design`, `leo-init-product`, `leo-plan-my-cycle`, `leo-promote`, `leo-retarget-branch`, `leo-session-prompt-audit`, `leo-ship`, `leo-triage-dependabot`, `leo-triage-inbox`, `leo-triage-pr-comments`, `leo-triage-sentry-nonprod`, `leo-triage-sentry-prod`.
