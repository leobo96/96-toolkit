# Registry

The only place an alias is bound to a plugin. A plugin's text says "the `<alias>` dependency"; this table says which plugin and whether it is required.

- **capability**: another plugin does the work (a role, a gate, a workflow). The alias is the intent; the row names the plugin and the interface that serves it — the agent, for a role module (dispatch or impersonate it; it picks its own lane), or the skill or port, for a library module. Module kinds are declared in `modules.md`. A caller declares intent and preconditions, never a section inside the target.
- **knowledge**: rules the caller loads into its own context. The row names the plugin and the exact skill. Most knowledge aliases resolve into `leo-shared` (conduct, handoff, routing, role-playing and more) and ten of eleven plugins use some of them. That is expected and is not a declared dependency: a plugin uses an alias by name, and the registry can rebind it.

| Alias | Type | Plugin | Name | Need |
|---|---|---|---|---|
| `agent-conduct` | knowledge | `leo-repo-management` | `leo-shared-agent-behavior-rules` | optional |
| `authentication` | knowledge | `leo-agentic-manager-product` | `leo-product-eng-auth` | optional |
| `branch-retargeting` | capability | `leo-agentic-platform` | `leo-platform` | optional |
| `branch-workflow` | capability | `leo-agentic-platform` | `leo-platform` | optional |
| `bug-diagnosis` | knowledge | `leo-agentic-qa` | `leo-qa-debug-bug-fix-verification` | optional |
| `change-propagation` | capability | `leo-agentic-platform` | `leo-platform` | optional |
| `code-reviewer` | capability | `leo-agentic-manager-product` | `leo-eng-reviewer` | optional |
| `coder` | capability | `leo-agentic-manager-product` | `leo-eng` | optional |
| `component-extraction` | capability | `leo-agentic-manager-product` | `leo-eng` | optional |
| `convention-audit` | capability | `leo-agentic-manager-product` | `leo-eng-reviewer` | optional |
| `copy-build` | capability | `leo-repo-copywriter` | `leo-copywriter-copy-builder` | optional |
| `copy-review` | capability | `leo-repo-copywriter` | `leo-copywriter-copy-reviewer` | optional |
| `data-migration` | capability | `leo-agentic-platform` | `leo-platform` | optional |
| `dependency-update-review` | capability | `leo-repo-prod-ops` | `leo-product-maintain` | optional |
| `design-context` | knowledge | `leo-repo-visual` | `leo-visual-init-design-context` | optional |
| `design-critique` | capability | `leo-agentic-manager-product` | `leo-design-reviewer` | optional |
| `designer` | capability | `leo-agentic-manager-product` | `leo-design` | optional |
| `design-reviewer` | capability | `leo-agentic-manager-product` | `leo-design-reviewer` | optional |
| `docs-policy` | capability | `leo-repo-documentation` | `leo-repo-documentation-docs-governance` | optional |
| `error-monitor` | capability | `leo-agentic-manager-entry` | `leo-entry-port-error-monitor` | optional |
| `handoff` | knowledge | `leo-repo-shared` | `leo-comms-handoff` | optional |
| `interface-copy` | knowledge | `leo-agentic-manager-product` | `leo-product-design-ui-copy-rules` | optional |
| `issue-creation` | capability | `leo-agentic-manager-product` | `leo-pm` | optional |
| `launch-readiness` | capability | `leo-agentic-qa` | `leo-qa` | optional |
| `library-docs` | capability | `leo-agentic-manager-entry` | `leo-entry-port-library-docs` | optional |
| `local-servers` | knowledge | `leo-repo-shared` | `leo-shared-dev-servers` | optional |
| `maintainer` | capability | `leo-repo-prod-ops` | `leo-product-maintain` | optional |
| `owner-preferences` | knowledge | `leo-repo-admin` | `leo-admin-preferences` | optional |
| `pipeline-repair` | capability | `leo-agentic-qa` | `leo-qa` | optional |
| `platform-operator` | capability | `leo-agentic-platform` | `leo-platform` | optional |
| `pr-readiness` | capability | `leo-agentic-platform` | `leo-platform` | optional |
| `pre-work-checks` | capability | `leo-agentic-platform` | `leo-platform` | optional |
| `product-manager` | capability | `leo-agentic-manager-product` | `leo-pm` | optional |
| `product-context` | knowledge | `leo-agentic-manager-product` | `leo-product-pm-init-product-context` | optional |
| `production-error-handling` | capability | `leo-repo-prod-ops` | `leo-product-maintain` | optional |
| `promotion` | capability | `leo-agentic-platform` | `leo-platform` | optional |
| `quality-assurance` | capability | `leo-agentic-qa` | `leo-qa` | optional |
| `quality-gate` | capability | `leo-agentic-qa` | `leo-qa` | optional |
| `registry` | knowledge | `leo-agentic-manager-entry` | `leo-entry` | required |
| `repo-vocabulary` | knowledge | `leo-agentic-manager-entry` | `leo-entry-port-vocabulary` | required |
| `adapters-vocabulary` | knowledge | `leo-repo-adapters` | `leo-repo-adapters-vocabulary` | optional |
| `role-playing` | knowledge | `leo-repo-management` | `leo-shared-impersonate-role` | optional |
| `router` | capability | `leo-agentic-manager-entry` | `leo-entry` | optional |
| `routing` | knowledge | `leo-repo-management` | `leo-shared-routing` | optional |
| `airtable` | capability | `leo-repo-adapters` | `leo-repo-adapter-airtable` | optional |
| `intercom` | capability | `leo-repo-adapters` | `leo-repo-adapter-intercom` | optional |
| `launchdarkly` | capability | `leo-repo-adapters` | `leo-repo-adapter-launchdarkly` | optional |
| `linear` | capability | `leo-repo-adapters` | `leo-repo-adapter-linear` | optional |
| `sentry` | capability | `leo-repo-adapters` | `leo-repo-adapter-sentry` | optional |
| `slack` | capability | `leo-repo-adapters` | `leo-repo-adapter-slack` | optional |
| `satellite-app-handoff` | capability | `leo-agentic-platform` | `leo-platform` | optional |
| `secure-coding` | knowledge | `leo-agentic-manager-product` | `leo-product-eng-security-rules` | optional |
| `security-assurance` | capability | `leo-agentic-security` | `leo-security` | optional |
| `security-gate` | capability | `leo-agentic-security` | `leo-security` | optional |
| `serverless-hosting` | knowledge | `leo-agentic-manager-product` | `leo-product-eng-serverless-backend` | optional |
| `shipping` | capability | `leo-agentic-platform` | `leo-platform` | optional |
| `slide-design` | knowledge | `leo-repo-visual` | `leo-visual-slide-design-rules` | optional |
| `spec-driven-coding` | knowledge | `leo-agentic-manager-product` | `leo-product-eng-coder-spec-driven` | optional |
| `support-inbox` | capability | `leo-agentic-manager-entry` | `leo-entry-port-support-inbox` | optional |
| `team-messaging` | knowledge | `leo-repo-shared` | `leo-comms-write-team-messages` | optional |
| `test-strategy` | knowledge | `leo-agentic-qa` | `leo-qa-test-architecture-rules` | optional |
| `tracker` | capability | `leo-agentic-manager-entry` | `leo-entry-port-tracker` | optional |
| `typed-language-rules` | knowledge | `leo-agentic-manager-product` | `leo-product-eng-typescript-rules` | optional |
| `urgent-fix` | capability | `leo-agentic-platform` | `leo-platform` | optional |
| `user-journey-check` | capability | `leo-agentic-qa` | `leo-qa` | optional |
| `visual-color` | knowledge | `leo-repo-visual` | `leo-visual-color-rules` | optional |
| `visual-foundations` | knowledge | `leo-repo-visual` | `leo-visual-foundations-rules` | optional |
| `visual-review` | knowledge | `leo-repo-visual` | `leo-visual-reviewer-critique-review` | optional |
| `visual-typography` | knowledge | `leo-repo-visual` | `leo-visual-typography-rules` | optional |
| `web-design` | knowledge | `leo-repo-visual` | `leo-visual-web-design-rules` | optional |
| `wiki-curation` | capability | `leo-repo-documentation` | `leo-repo-documentation-curate-wiki` | optional |

## Exact-name exceptions

Names that stay literal because the harness needs them: an agent's `skills:` preload, hook scripts, templates and config values, and the `leo-admin` commands. A slash command needs a fixed target, so each command names the skill it aliases.

`leo-admin` commands: `leo-add-rule`, `leo-add-skills-to-organization`, `leo-backport`, `leo-create-tracker-issue`, `leo-curate-wiki`, `leo-extract-components`, `leo-find-enforcement-opportunities`, `leo-hotfix`, `leo-init-design`, `leo-init-product`, `leo-promote`, `leo-retarget-branch`, `leo-session-prompt-audit`, `leo-ship`, `leo-triage-dependabot`, `leo-triage-inbox`, `leo-triage-pr-comments`, `leo-triage-sentry-nonprod`, `leo-triage-sentry-prod`.
