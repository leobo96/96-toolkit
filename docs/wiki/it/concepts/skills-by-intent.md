```mermaid
flowchart TB
    A["Skills By Intent"]:::main
    B["Raw source: skills-by-intent.md"]:::support
    A --> B

    classDef main fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef support fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
```

# Skills by intent

Find a skill by what you want to do, not by which plugin owns it. For the skill → plugin → layer mapping see [skills.md](skills.md) (organised by owner). Names below are the current names; the plugin is the part after `leo-` (`leo-sign-off` lives in `leo-qa`).

Status: draft index, written 2026-12-10 from skill names, descriptions and a read of the suspects listed under "Naming issues resolved". Regenerate it when skills are added, renamed or moved.

## Plan and specify (PM)

| I want to... | Skill |
|---|---|
| Turn a product or marketing idea into a PRD | `leo-use-case-idea-to-prd` |
| Initialise a project's PRODUCT.md context layer | `leo-init-product-context` |
| Turn a PRD into tracker work | `leo-use-case-prd-to-tracker-work` |
| Write one tracker issue (engineer view, then agent context) | `leo-create-tracker-issue` |
| Plan product-led growth for a feature | `leo-plg` |
| Decide email strategy before building templates | `leo-email-practices` |
| Review a PRD (checks, P0 to P3) | `leo-reviewing` |

## Design

| I want to... | Skill |
|---|---|
| Spec a canvas component before implementing | `leo-agentic-manager-product-design-canvas-spec` |
| Design an interaction flow or user journey | `leo-agentic-manager-product-design-user-journey-flow-design` |
| Prototype a page from notes or requirements | `leo-agentic-manager-product-design-ui-prototype-design` |
| Review or critique a screen, flow or prototype | `leo-agentic-manager-product-design-reviewer-critique-review` |
| Design a landing, pricing, docs, blog or portfolio page | `leo-web-design-rules` |
| Design or restyle a slide deck or presentation | `leo-slide-design-rules` |
| Review or critique a landing page, slide deck, or the visual layer of an app screen | `leo-visual-critique-review` |
| Initialise a project's DESIGN.md from its real tokens | `leo-domain-visual-init-design-context` |
| Check design rules: UX, visuals, colour, type, motion, copy | `leo-agentic-manager-product-design-ux-rules`, `leo-foundations-rules`, `leo-color-rules`, `leo-typography-rules`, `leo-agentic-manager-product-design-ui-motion-rules`, `leo-agentic-manager-product-design-ui-copy-rules` |

## Build (engineering)

| I want to... | Skill |
|---|---|
| Implement code as a coder subagent | `leo-product-eng-coder-spec-driven` |
| Decide layers and abstractions | `leo-product-eng-coding-principles` |
| Backend: DDD/CQRS modules, scaffolding, Lambda/SST | `leo-product-eng-ddd-cqrs-backend`, `-scaffold-backend-module`, `-serverless-backend` |
| Frontend: components, API layer, routing, speed | `leo-product-eng-react-component-rules`, `-frontend-api-layer`, `-app-routing-rules`, `-frontend-craft-rules` |
| Language and schema rules | `leo-product-eng-typescript-rules`, `-zod-schema-rules` |
| Stories and i18n glossary | `leo-product-eng-storybook-rules` |
| Auth, email, untrusted input | `leo-product-eng-auth`, `-email`, `-security-rules` |
| Extract components or design tokens from an app | `leo-product-eng-extract-components` |

## Verify and review

| I want to... | Skill |
|---|---|
| Audit a diff against the repo conventions | `leo-product-eng-reviewer-convention-audit` |
| Review frontend perceived speed | `leo-product-eng-reviewer-frontend-load-speed` |
| Fix or investigate a bug or failing test | `leo-debug-bug-fix-verification` |
| Fix failing CI | `leo-ci-failure-fixing` |
| Write or restructure tests | `leo-test-architecture-rules` |
| Audit or speed up a test suite | `leo-test-suite-audit` |
| Walk a purchase, sign-up or invite journey | `leo-journey-walk` |
| Sweep a web app before launch (UX lens) | `leo-pre-launch-sweep` |
| Sweep a release before launch (security lens) | `leo-security-pre-launch-sweep` |
| Sign off before shipping | `leo-sign-off`, then `leo-security-sign-off` for security-relevant changes |

## Ship and release

Rough order: preflight, then PR hygiene, then ship, with merge-gate and promote around it.

| I want to... | Skill |
|---|---|
| Start a ticket or open a branch | `leo-preflight-checks` |
| Commit, branch, rebase, open or merge a PR | `leo-git-flow-release` |
| Run the pre-PR hygiene gate | `leo-pr-hygiene-gate` |
| Get an auto-merge / ask / stop verdict | `leo-merge-gate` |
| Ship a PR (open, gate, merge, clean up) | `leo-ship` |
| Open or update a promotion PR | `leo-promote` |
| Back-port the base branch into integration | `leo-backport` |
| Rebase a conflicting PR onto a new target | `leo-retarget-branch` |
| Change a persisted row shape | `leo-persisted-schema-migration` |
| Remove a CloudFormation export, SST stage ops | `leo-sst-stage-ops` |
| Wire a new satellite app to the main app | `leo-satellite-app-linking` |
| Send a fix straight to production | `leo-hotfix` |

## Operate and support (use-case skills in `leo-application`)

| I want to... | Skill |
|---|---|
| Triage errors, inbox and CI in one pass | `leo-use-case-triage-inbox` |
| Triage prod or non-prod errors | `leo-use-case-prod-error-triage`, `leo-use-case-nonprod-error-triage` |
| Fix triaged errors (umbrella PR) and resolve them in the monitor | `leo-use-case-prod-error-resolution` |
| Triage Dependabot PRs | `leo-use-case-triage-dependabot` |
| Triage comments on my PRs | `leo-use-case-triage-pr-comments` |
| Write support-center articles | `leo-use-case-write-support-articles` |

## Communicate and hand over

| I want to... | Skill |
|---|---|
| Hand work to a human teammate | `leo-handoff` |
| See where things stand / progress bar | `leo-whats-next` |
| Draft a team message or transactional email | `leo-write-team-messages` |
| Make a slide deck artifact | `leo-create-slides-artifact` |
| Build, update or check a decision artifact (answers stored in the page) | `leo-decision-artifact` |
| Start dev servers or Storybook | `leo-dev-servers` |
| Use the repo feature map | `leo-feature-map` |
| Compare product and platform engineer roles | `leo-shared-engineer-roles` |

## Docs and wiki

`leo-docs-governance` (every produced doc saved as a source of truth), `leo-curate-wiki`.

## Maintain the skills system itself (DevEx)

| I want to... | Skill |
|---|---|
| Add a rule to a skill | `leo-domain-dev-ex-add-skills-to-organization` |
| Place a new skill in a plugin and layer | `leo-domain-dev-ex-add-skills-to-organization` |
| Fold a corpus of rules into skills | `leo-domain-dev-ex-add-skills-to-organization` |
| Extract knowledge from an external package | `leo-domain-dev-ex-add-skills-to-organization` |
| Cut text without losing facts | `leo-cut-text` |
| Split a skill's policy from its execution | `leo-dev-ex-skill-policy-exec-refactor` |
| Convert a command to a skill alias | `leo-command-to-skill-alias` |
| Find rules a lint or hook could enforce | `leo-domain-dev-ex-find-enforcement-opportunities` |
| Audit session prompts for silent defaults | `leo-domain-dev-ex-session-prompt-audit` |
| Audit monorepo health or repo clutter | `leo-monorepo-health-check`, `leo-domain-dev-ex-declutter-cleanup` |
| Audit product analytics tracking | `leo-analytics-tracking-audit` |

## Orchestration and plumbing (rarely invoked by a human)

- Routing and ownership: `leo-assign-issue`, `leo-manager-entry-manager-onboard`, `leo-routing`, `leo-impersonate-role`, `leo-shared-superpowers-stand-ins`, `leo-agent-behavior-rules`, `leo-preferences`.
- Registry: `leo-manager-entry`, `leo-port-vocabulary` (in `leo-infra-ports`).
- Adapters (tracker, error monitor, support inbox, library docs, and their Linear / Sentry / Intercom / LaunchDarkly / Slack / Airtable implementations): `leo-port-tracker`, `-port-support-inbox`, `-port-error-monitor`, `-port-library-docs` in `leo-infra-ports`; `leo-infra-adapters-linear`, `-intercom`, `-sentry`, `-launchdarkly`, `-slack`, `-airtable` in `leo-infra-adapters`.
- One `-dependencies` skill per plugin (11): resolves "the `<alias>` dependency".

## Naming issues resolved (#179, 2026-12-10)

- The UX pre-launch sweep is `leo-pre-launch-sweep` (QA's launch-readiness lane); the security one is `leo-security-pre-launch-sweep`, so the plugin prefix says which lens each covers.
- The satellite-app skill is `leo-satellite-app-linking`, so it no longer collides with `leo-handoff` (a note for a human teammate). Its capability alias `satellite-app-handoff` is unchanged.
- `leo-hotfix` lives in `leo-platform` (it was `leo-application-hotfix`); the `urgent-fix` alias moved with it. <!-- renames-skip -->
- The PRD checks are folded into `leo-product-ux-research-reviewing` (the former `-prd-review` skill is gone).
- Prod-ops skills moved to `leo-application` as `leo-use-case-*` (e.g. `leo-use-case-prod-error-triage`, `leo-use-case-triage-inbox`). The old `leo-application-prod-ops` plugin was deleted; all its skills are now in `leo-application`.
