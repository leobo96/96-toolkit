# Skills by intent

Find a skill by what you want to do, not by which plugin owns it. For the skill → plugin → role
mapping see [skills.md](skills.md) (organised by owner). Names below are the current names; the
plugin is the part after `leo-` (`leo-agentic-qa-sign-off` lives in `leo-qa`).

Status: draft index, written 2026-12-10 from skill names, descriptions and a read of the suspects
listed under "Naming issues resolved". Regenerate it when skills are added, renamed or moved.

## Plan and specify (PM)

| I want to... | Skill |
|---|---|
| Turn a product or marketing idea into a PRD | `leo-agentic-manager-product-product-ux-research-idea-to-prd` |
| Initialise a project's PRODUCT.md context layer | `leo-agentic-manager-product-product-ux-research-init-product-context` |
| Turn a PRD into tracker work | `leo-agentic-manager-product-product-ux-research-prd-to-tracker-work` |
| Write one tracker issue (engineer view, then agent context) | `leo-agentic-manager-product-product-ux-research-create-tracker-issue` |
| Plan product-led growth for a feature | `leo-agentic-manager-product-product-ux-research-plg` |
| Decide email strategy before building templates | `leo-agentic-manager-product-product-ux-research-email-practices` |
| Review a PRD (checks, P0 to P3) | `leo-agentic-manager-product-product-ux-research-reviewer` |

## Design

| I want to... | Skill |
|---|---|
| Spec a canvas component before implementing | `leo-agentic-manager-product-design-canvas-spec` |
| Design an interaction flow or user journey | `leo-agentic-manager-product-design-user-journey-flow-design` |
| Prototype a page from notes or requirements | `leo-agentic-manager-product-design-ui-prototype-design` |
| Review or critique a screen, flow or prototype | `leo-agentic-manager-product-design-reviewer-critique-review` |
| Design a landing, pricing, docs, blog or portfolio page | `leo-repo-visual-web-design-rules` |
| Design or restyle a slide deck or presentation | `leo-repo-visual-slide-design-rules` |
| Review or critique a landing page, slide deck, or the visual layer of an app screen | `leo-repo-visual-reviewer-critique-review` |
| Initialise a project's DESIGN.md from its real tokens | `leo-repo-visual-init-design-context` |
| Check design rules: UX, visuals, colour, type, motion, copy | `leo-agentic-manager-product-design-ux-rules`, `leo-repo-visual-foundations-rules`, `leo-repo-visual-color-rules`, `leo-repo-visual-typography-rules`, `leo-agentic-manager-product-design-ui-motion-rules`, `leo-agentic-manager-product-design-ui-copy-rules` |

## Build (engineering)

| I want to... | Skill |
|---|---|
| Implement code as a coder subagent | `leo-agentic-manager-product-eng-coder-spec-driven` |
| Decide layers and abstractions | `leo-agentic-manager-product-eng-coding-principles` |
| Backend: DDD/CQRS modules, scaffolding, Lambda/SST | `leo-agentic-manager-product-eng-ddd-cqrs-backend`, `-scaffold-backend-module`, `-serverless-backend` |
| Frontend: components, API layer, routing, speed | `leo-agentic-manager-product-eng-react-component-rules`, `-frontend-api-layer`, `-app-routing-rules`, `-frontend-craft-rules` |
| Language and schema rules | `leo-agentic-manager-product-eng-typescript-rules`, `-zod-schema-rules` |
| Stories and i18n glossary | `leo-agentic-manager-product-eng-storybook-rules` |
| Auth, email, untrusted input | `leo-agentic-manager-product-eng-auth`, `-email`, `-security-rules` |
| Extract components or design tokens from an app | `leo-agentic-manager-product-eng-extract-components` |

## Verify and review

| I want to... | Skill |
|---|---|
| Audit a diff against the repo conventions | `leo-agentic-manager-product-eng-reviewer-convention-audit` |
| Review frontend perceived speed | `leo-agentic-manager-product-eng-reviewer-frontend-load-speed` |
| Fix or investigate a bug or failing test | `leo-agentic-qa-debug-bug-fix-verification` |
| Fix failing CI | `leo-agentic-qa-ci-failure-fixer` |
| Write or restructure tests | `leo-agentic-qa-test-architecture-rules` |
| Audit or speed up a test suite | `leo-agentic-qa-test-suite-audit` |
| Walk a purchase, sign-up or invite journey | `leo-agentic-qa-journey-walk` |
| Sweep a web app before launch (UX lens) | `leo-agentic-qa-pre-launch-sweep` |
| Sweep a release before launch (security lens) | `leo-agentic-security-pre-launch-sweep` |
| Sign off before shipping | `leo-agentic-qa-sign-off`, then `leo-agentic-security-sign-off` for security-relevant changes |

## Ship and release

Rough order: preflight, then PR hygiene, then ship, with merge-gate and promote around it.

| I want to... | Skill |
|---|---|
| Start a ticket or open a branch | `leo-agentic-platform-preflight-checks` |
| Commit, branch, rebase, open or merge a PR | `leo-agentic-platform-git-flow-release` |
| Run the pre-PR hygiene gate | `leo-agentic-platform-pr-hygiene-gate` |
| Get an auto-merge / ask / stop verdict | `leo-agentic-platform-merge-gate` |
| Ship a PR (open, gate, merge, clean up) | `leo-agentic-platform-ship` |
| Open or update a promotion PR | `leo-agentic-platform-promote` |
| Back-port the base branch into integration | `leo-agentic-platform-backport` |
| Rebase a conflicting PR onto a new target | `leo-agentic-platform-retarget-branch` |
| Change a persisted row shape | `leo-agentic-platform-persisted-schema-migration` |
| Remove a CloudFormation export, SST stage ops | `leo-agentic-platform-sst-stage-ops` |
| Wire a new satellite app to the main app | `leo-agentic-platform-satellite-app-linking` |
| Send a fix straight to production | `leo-agentic-platform-hotfix` |

## Operate and support

| I want to... | Skill |
|---|---|
| Triage errors, inbox and CI in one pass | `leo-repo-prod-ops-triage-inbox` |
| Triage prod or non-prod errors | `leo-repo-prod-ops-prod-error-triage`, `leo-repo-prod-ops-nonprod-error-triage` |
| Triage Dependabot PRs | `leo-repo-prod-ops-triage-dependabot` |
| Triage comments on my PRs | `leo-repo-prod-ops-triage-pr-comments` |
| Write support-center articles | `leo-repo-prod-ops-write-support-articles` |

## Communicate and hand over

| I want to... | Skill |
|---|---|
| Hand work to a human teammate | `leo-repo-shared-handoff` |
| See where things stand / progress bar | `leo-repo-shared-whats-next` |
| Draft a team message or transactional email | `leo-repo-shared-write-team-messages` |
| Make a slide deck artifact | `leo-repo-shared-create-slides-artifact` |
| Build, update or check a decision artifact (answers stored in the page) | `leo-repo-shared-decision-artifact` |
| Start dev servers or Storybook | `leo-repo-shared-dev-servers` |
| Use the repo feature map | `leo-repo-shared-feature-map` |
| Compare product and platform engineer roles | `leo-shared-engineer-roles` |

## Docs and wiki

`leo-agentic-librarian-docs-governance` (every produced doc saved as a source of truth), `leo-agentic-librarian-curate-wiki`.

## Maintain the skills system itself (DevEx)

| I want to... | Skill |
|---|---|
| Add a rule to a skill | `leo-repo-dev-ex-add-skills-to-organization` |
| Place a new skill in a plugin and role | `leo-repo-dev-ex-add-skills-to-organization` |
| Fold a corpus of rules into skills | `leo-repo-dev-ex-add-skills-to-organization` |
| Extract knowledge from an external package | `leo-repo-dev-ex-add-skills-to-organization` |
| Cut text without losing facts | `leo-repo-dev-ex-cut-text` |
| Split a skill's policy from its execution | `leo-dev-ex-skill-policy-exec-refactor` |
| Convert a command to a skill alias | `leo-repo-dev-ex-command-to-skill-alias` |
| Find rules a lint or hook could enforce | `leo-repo-dev-ex-find-enforcement-opportunities` |
| Audit session prompts for silent defaults | `leo-repo-dev-ex-session-prompt-audit` |
| Audit monorepo health or repo clutter | `leo-repo-dev-ex-monorepo-health-check`, `leo-repo-dev-ex-repo-declutter-cleanup` |
| Audit product analytics tracking | `leo-repo-dev-ex-analytics-tracking-audit` |

## Orchestration and plumbing (rarely invoked by a human)

- Routing and ownership: `leo-repo-management-assign-issue`, `leo-agentic-manager-entry-manager-onboard`, `leo-repo-management-routing`,
  `leo-repo-management-impersonate-role`, `leo-shared-superpowers-stand-ins`, `leo-repo-management-agent-behavior-rules`,
  `leo-repo-admin-preferences`.
- Registry: `leo-template-agentic-manager-entry`, `leo-agentic-manager-entry-port-vocabulary` (in template).
- Adapters (tracker, error monitor, support inbox, library docs, and their Linear / Sentry / Intercom / LaunchDarkly / Slack / Airtable implementations): `leo-agentic-manager-entry-port-tracker`, `-port-support-inbox`, `-port-error-monitor`, `-port-library-docs` in `leo-agentic-manager-entry`; `leo-repo-adapters-linear`, `-intercom`, `-sentry`, `-launchdarkly`, `-slack`, `-airtable` in `leo-repo-adapters`.
- One `-dependencies` skill per plugin (11): resolves "the `<alias>` dependency".

## Naming issues resolved (#179, 2026-12-10)

- The UX pre-launch sweep is `leo-agentic-qa-pre-launch-sweep` (QA's launch-readiness lane); the security
  one is `leo-agentic-security-pre-launch-sweep`, so the plugin prefix says which lens each covers.
- The satellite-app skill is `leo-agentic-platform-satellite-app-linking`, so it no longer collides with
  `leo-repo-shared-handoff` (a note for a human teammate). Its capability alias `satellite-app-handoff` is unchanged.
- `leo-agentic-platform-hotfix` lives in `leo-platform` (it was `leo-repo-prod-ops-hotfix`); the `urgent-fix` alias moved with it. <!-- renames-skip -->
- The PRD checks are folded into `leo-agentic-manager-product-product-ux-research-reviewer` (the former `-prd-review` skill is gone).
