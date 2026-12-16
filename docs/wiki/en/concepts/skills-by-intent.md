# Skills by intent

## Skills by intent

# Skills by intent

Find a skill by what you want to do, not by which plugin owns it. For the skill → plugin → layer mapping see [skills.md](concepts/skills.md) (organised by owner). Names below are the current names; the plugin is the part after `` (`sign-off` lives in `qa`).

Status: draft index, written 2026-12-10 from skill names, descriptions and a read of the suspects listed under "Naming issues resolved". Regenerate it when skills are added, renamed or moved.

## Plan and specify (PM)

| I want to... | Skill |
|---|---|
| Turn a product or marketing idea into a PRD | `use-case-idea-to-prd` |
| Initialise a project's PRODUCT.md context layer | `init-product-context` |
| Turn a PRD into tracker work | `use-case-prd-to-tracker-work` |
| Write one tracker issue (engineer view, then agent context) | `create-tracker-issue` |
| Plan product-led growth for a feature | `plg` |
| Decide email strategy before building templates | `email-practices` |
| Review a PRD (checks, P0 to P3) | `reviewing` |

## Design

| I want to... | Skill |
|---|---|
| Spec a canvas component before implementing | `agentic-manager-product-design-canvas-spec` |
| Design an interaction flow or user journey | `agentic-manager-product-design-user-journey-flow-design` |
| Prototype a page from notes or requirements | `agentic-manager-product-design-ui-prototype-design` |
| Review or critique a screen, flow or prototype | `agentic-manager-product-design-reviewer-critique-review` |
| Design a landing, pricing, docs, blog or portfolio page | `web-design-rules` |
| Design or restyle a slide deck or presentation | `slide-design-rules` |
| Review or critique a landing page, slide deck, or the visual layer of an app screen | `visual-critique-review` |
| Initialise a project's DESIGN.md from its real tokens | `domain-visual-init-design-context` |
| Check design rules: UX, visuals, colour, type, motion, copy | `agentic-manager-product-design-ux-rules`, `foundations-rules`, `color-rules`, `typography-rules`, `agentic-manager-product-design-ui-motion-rules`, `agentic-manager-product-design-ui-copy-rules` |

## Build (engineering)

| I want to... | Skill |
|---|---|
| Implement code as a coder subagent | `product-eng-coder-spec-driven` |
| Decide layers and abstractions | `product-eng-coding-principles` |
| Backend: DDD/CQRS modules, scaffolding, Lambda/SST | `product-eng-ddd-cqrs-backend`, `-scaffold-backend-module`, `-serverless-backend` |
| Frontend: components, API layer, routing, speed | `product-eng-react-component-rules`, `-frontend-api-layer`, `-app-routing-rules`, `-frontend-craft-rules` |
| Language and schema rules | `product-eng-typescript-rules`, `-zod-schema-rules` |
| Stories and i18n glossary | `product-eng-storybook-rules` |
| Auth, email, untrusted input | `product-eng-auth`, `-email`, `-security-rules` |
| Extract components or design tokens from an app | `product-eng-extract-components` |

## Verify and review

| I want to... | Skill |
|---|---|
| Audit a diff against the repo conventions | `product-eng-reviewer-convention-audit` |
| Review frontend perceived speed | `product-eng-reviewer-frontend-load-speed` |
| Fix or investigate a bug or failing test | `debug-bug-fix-verification` |
| Fix failing CI | `ci-failure-fixing` |
| Write or restructure tests | `test-architecture-rules` |
| Audit or speed up a test suite | `test-suite-audit` |
| Walk a purchase, sign-up or invite journey | `journey-walk` |
| Sweep a web app before launch (UX lens) | `pre-launch-sweep` |
| Sweep a release before launch (security lens) | `security-pre-launch-sweep` |
| Sign off before shipping | `sign-off`, then `security-sign-off` for security-relevant changes |

## Ship and release

Rough order: preflight, then PR hygiene, then ship, with merge-gate and promote around it.

| I want to... | Skill |
|---|---|
| Start a ticket or open a branch | `preflight-checks` |
| Commit, branch, rebase, open or merge a PR | `git-flow-release` |
| Run the pre-PR hygiene gate | `pr-hygiene-gate` |
| Get an auto-merge / ask / stop verdict | `merge-gate` |
| Ship a PR (open, gate, merge, clean up) | `ship` |
| Open or update a promotion PR | `promote` |
| Back-port the base branch into integration | `backport` |
| Rebase a conflicting PR onto a new target | `retarget-branch` |
| Change a persisted row shape | `persisted-schema-migration` |
| Remove a CloudFormation export, SST stage ops | `sst-stage-ops` |
| Wire a new satellite app to the main app | `satellite-app-linking` |
| Send a fix straight to production | `hotfix` |

## Operate and support (use-case skills in `application`)

| I want to... | Skill |
|---|---|
| Triage errors, inbox and CI in one pass | `use-case-triage-inbox` |
| Triage prod or non-prod errors | `use-case-prod-error-triage`, `use-case-nonprod-error-triage` |
| Fix triaged errors (umbrella PR) and resolve them in the monitor | `use-case-prod-error-resolution` |
| Triage Dependabot PRs | `use-case-triage-dependabot` |
| Triage comments on my PRs | `use-case-triage-pr-comments` |
| Write support-center articles | `use-case-write-support-articles` |

## Communicate and hand over

| I want to... | Skill |
|---|---|
| Hand work to a human teammate | `handoff` |
| See where things stand / progress bar | `whats-next` |
| Draft a team message or transactional email | `write-team-messages` |
| Make a slide deck artifact | `create-slides-artifact` |
| Build, update or check a decision artifact (answers stored in the page) | `decision-artifact` |
| Start dev servers or Storybook | `dev-servers` |
| Use the repo feature map | `feature-map` |
| Compare product and platform engineer roles | `shared-engineer-roles` |

## Docs and wiki

`docs-governance` (every produced doc saved as a source of truth), `curate-wiki`.

## Maintain the skills system itself (DevEx)

| I want to... | Skill |
|---|---|
| Add a rule to a skill | `domain-dev-ex-add-skills-to-organization` |
| Place a new skill in a plugin and layer | `domain-dev-ex-add-skills-to-organization` |
| Fold a corpus of rules into skills | `domain-dev-ex-add-skills-to-organization` |
| Extract knowledge from an external package | `domain-dev-ex-add-skills-to-organization` |
| Cut text without losing facts | `cut-text` |
| Split a skill's policy from its execution | `dev-ex-skill-policy-exec-refactor` |
| Convert a command to a skill alias | `command-to-skill-alias` |
| Find rules a lint or hook could enforce | `domain-dev-ex-find-enforcement-opportunities` |
| Audit session prompts for silent defaults | `domain-dev-ex-session-prompt-audit` |
| Audit monorepo health or repo clutter | `monorepo-health-check`, `domain-dev-ex-declutter-cleanup` |
| Audit product analytics tracking | `analytics-tracking-audit` |

## Orchestration and plumbing (rarely invoked by a human)

- Routing and ownership: `assign-issue`, `manager-entry-manager-onboard`, `routing`, `impersonate-role`, `shared-superpowers-stand-ins`, `agent-behavior-rules`, `preferences`.
- Registry: `manager-entry`, `port-vocabulary` (in `ports`).
- Adapters (tracker, error monitor, support inbox, library docs, and their Linear / Sentry / Intercom / LaunchDarkly / Slack / Airtable implementations): `port-tracker`, `-port-support-inbox`, `-port-error-monitor`, `-port-library-docs` in `ports`; `infra-adapters-linear`, `-intercom`, `-sentry`, `-launchdarkly`, `-slack`, `-airtable` in `adapters`.
- One `-dependencies` skill per plugin (11): resolves "the `<alias>` dependency".

## Naming issues resolved (#179, 2026-12-10)

- The UX pre-launch sweep is `pre-launch-sweep` (QA's launch-readiness lane); the security one is `security-pre-launch-sweep`, so the plugin prefix says which lens each covers.
- The satellite-app skill is `satellite-app-linking`, so it no longer collides with `handoff` (a note for a human teammate). Its capability alias `satellite-app-handoff` is unchanged.
- `leo-hotfix` lives in `leo-platform` (it was `leo-application-hotfix`); the `urgent-fix` alias moved with it. <!-- renames-skip -->
- The PRD checks are folded into `product-ux-research-reviewing` (the former `-prd-review` skill is gone).
- Prod-ops skills moved to `application` as `use-case-*` (e.g. `use-case-prod-error-triage`, `use-case-triage-inbox`). The old `application-prod-ops` plugin was deleted; all its skills are now in `application`.


---
