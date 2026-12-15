# Registry

The only place an alias is bound to a plugin. A plugin's text says "the `<alias>` dependency"; this table says which plugin and whether it is required.

- **capability**: another plugin does the work (a role, a gate, a workflow). The alias is the intent; the row names the plugin and the interface that serves it — the agent, for a role module (dispatch or impersonate it; it picks its own lane), or the skill or port, for a library module. Module kinds are declared in `modules.md`. A caller declares intent and preconditions, never a section inside the target.
- **knowledge**: rules the caller loads into its own context. The row names the plugin and the exact skill. Most knowledge aliases resolve into `leo-shared` (conduct, handoff, routing, role-playing and more) and ten of eleven plugins use some of them. That is expected and is not a declared dependency: a plugin uses an alias by name, and the registry can rebind it.

| Alias | Type | Plugin | Name | Need |
|---|---|---|---|---|
| `agent-conduct` | knowledge | `leo-repo-management` | `leo-agent-behavior-rules` | optional |
| `authentication` | knowledge | `leo-repo-engineering` | `leo-product-eng-auth` | optional |
| `branch-retargeting` | capability | `leo-souls` | `leo-platform` | optional |
| `branch-workflow` | capability | `leo-souls` | `leo-platform` | optional |
| `bug-diagnosis` | knowledge | `leo-repo-qa` | `leo-debug-bug-fix-verification` | optional |
| `change-propagation` | capability | `leo-souls` | `leo-platform` | optional |
| `code-reviewer` | capability | `leo-souls` | `leo-eng-reviewer` | optional |
| `coder` | capability | `leo-souls` | `leo-eng` | optional |
| `component-extraction` | capability | `leo-souls` | `leo-eng` | optional |
| `convention-audit` | capability | `leo-souls` | `leo-eng-reviewer` | optional |
| `copy-build` | capability | `leo-repo-copywriting` | `leo-copy-building` | optional |
| `copy-review` | capability | `leo-repo-copywriting` | `leo-copy-reviewing` | optional |
| `data-migration` | capability | `leo-souls` | `leo-platform` | optional |
| `designer` | capability | `leo-souls` | `leo-ui-design-builder` | optional |
| `design-context` | knowledge | `leo-repo-visual` | `leo-visual-design` | optional |
| `design-critique` | knowledge | `leo-repo-ui-design` | `leo-ui-critique-review` | optional |
| `design-reviewer` | capability | `leo-souls` | `leo-ui-design-reviewer` | optional |
| `docs-policy` | capability | `leo-repo-library` | `leo-docs-governance` | optional |
| `error-monitor` | capability | `leo-repo-ports` | `leo-port-error-monitor` | optional |
| `handoff` | knowledge | `leo-repo-shared` | `leo-handoff` | optional |
| `interface-copy` | knowledge | `leo-repo-ui-design` | `leo-ui-copy-rules` | optional |
| `issue-creation` | capability | `leo-souls` | `leo-ux-researcher` | optional |
| `launch-readiness` | capability | `leo-souls` | `leo-qa` | optional |
| `library-docs` | capability | `leo-repo-ports` | `leo-port-library-docs` | optional |
| `local-servers` | knowledge | `leo-repo-shared` | `leo-dev-servers` | optional |
| `owner-preferences` | knowledge | `leo-repo-administration` | `leo-preferences` | optional |
| `pipeline-repair` | capability | `leo-souls` | `leo-qa` | optional |
| `platform-operator` | capability | `leo-souls` | `leo-platform` | optional |
| `pr-readiness` | capability | `leo-souls` | `leo-platform` | optional |
| `pre-work-checks` | capability | `leo-souls` | `leo-platform` | optional |
| `product-manager` | capability | `leo-souls` | `leo-ux-researcher` | optional |
| `product-flow` | capability | `leo-repo-product` | `leo-product-flow-coordination` | optional |
| `product-context` | knowledge | `leo-repo-ux-research` | `leo-product-ux-research-init-product-context` | optional |
| `maintainer` | capability | `leo-agentic-manager-entry` | `leo-manager-entry` | optional |
| `promotion` | capability | `leo-souls` | `leo-platform` | optional |
| `quality-assurance` | capability | `leo-souls` | `leo-qa` | optional |
| `quality-gate` | capability | `leo-souls` | `leo-qa` | optional |
| `registry` | knowledge | `leo-agentic-manager-entry` | `leo-manager-entry` | required |
| `repo-vocabulary` | knowledge | `leo-repo-ports` | `leo-port-vocabulary` | required |
| `adapters-vocabulary` | knowledge | `leo-agentic-manager-entry` | `leo-adapters-vocabulary` | optional |
| `analytics` | capability | `leo-repo-ports` | `leo-port-analytics` | optional |
| `role-playing` | knowledge | `leo-repo-management` | `leo-impersonate-role` | optional |
| `router` | capability | `leo-agentic-manager-entry` | `leo-manager-entry` | optional |
| `routing` | knowledge | `leo-repo-management` | `leo-routing` | optional |
| `airtable` | capability | `leo-agentic-manager-entry` | `leo-adapters-airtable` | optional |
| `intercom` | capability | `leo-agentic-manager-entry` | `leo-adapters-intercom` | optional |
| `launchdarkly` | capability | `leo-agentic-manager-entry` | `leo-adapters-launchdarkly` | optional |
| `linear` | capability | `leo-agentic-manager-entry` | `leo-adapters-linear` | optional |
| `sentry` | capability | `leo-agentic-manager-entry` | `leo-adapters-sentry` | optional |
| `slack` | capability | `leo-agentic-manager-entry` | `leo-adapters-slack` | optional |
| `posthog` | capability | `leo-agentic-manager-entry` | `leo-adapters-posthog` | optional |
| `satellite-app-handoff` | capability | `leo-souls` | `leo-platform` | optional |
| `secure-coding` | knowledge | `leo-repo-engineering` | `leo-product-eng-security-rules` | optional |
| `security-assurance` | capability | `leo-souls` | `leo-security` | optional |
| `security-gate` | capability | `leo-souls` | `leo-security` | optional |
| `serverless-hosting` | knowledge | `leo-repo-engineering` | `leo-product-eng-serverless-backend` | optional |
| `shipping` | capability | `leo-souls` | `leo-platform` | optional |
| `slide-design` | knowledge | `leo-repo-visual` | `leo-slide-design-rules` | optional |
| `spec-driven-coding` | knowledge | `leo-repo-engineering` | `leo-product-eng-coder-spec-driven` | optional |
| `support-inbox` | capability | `leo-repo-ports` | `leo-port-support-inbox` | optional |
| `team-messaging` | knowledge | `leo-repo-shared` | `leo-write-team-messages` | optional |
| `test-strategy` | knowledge | `leo-repo-qa` | `leo-test-architecture-rules` | optional |
| `tracker` | capability | `leo-repo-ports` | `leo-port-tracker` | optional |
| `typed-language-rules` | knowledge | `leo-repo-engineering` | `leo-product-eng-typescript-rules` | optional |
| `urgent-fix` | capability | `leo-souls` | `leo-platform` | optional |
| `user-journey-check` | capability | `leo-souls` | `leo-qa` | optional |
| `visual-color` | knowledge | `leo-repo-visual` | `leo-color-rules` | optional |
| `visual-foundations` | knowledge | `leo-repo-visual` | `leo-foundations-rules` | optional |
| `visual-review` | knowledge | `leo-repo-visual` | `leo-visual-critique-review` | optional |
| `visual-typography` | knowledge | `leo-repo-visual` | `leo-typography-rules` | optional |
| `web-design` | knowledge | `leo-repo-visual` | `leo-web-design-rules` | optional |
| `wiki-curation` | capability | `leo-repo-library` | `leo-agentic-librarian-curate-wiki` | optional |
| `wiki-guidelines` | knowledge | `leo-repo-library` | `leo-wiki-guidelines` | optional |

Names that stay literal because the harness needs them: an agent's `skills:` preload, hook scripts, templates and config values, and the `leo-admin` commands. A slash command needs a fixed target, so each command names the skill it aliases.

`leo-admin` commands: `leo-add-rule`, `leo-add-skills-to-organization`, `leo-backport`, `leo-create-tracker-issue`, `leo-curate-wiki`, `leo-extract-components`, `leo-find-enforcement-opportunities`, `leo-hotfix`, `leo-init-design`, `leo-init-product`, `leo-promote`, `leo-retarget-branch`, `leo-session-prompt-audit`, `leo-ship`, `leo-triage-dependabot`, `leo-triage-inbox`, `leo-triage-pr-comments`, `leo-triage-sentry-nonprod`, `leo-triage-sentry-prod`.
