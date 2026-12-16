# leo-agent-plugins Marketplace

The leo-agent-plugins repository distributes **19 plugins** across three layers:

| Layer | Prefix | Purpose |
|---|---|---|
| Domain | `leo-domain-*` | Core orchestratable skills — atomic capabilities that use cases compose |
| Application | `leo-application` | Use-case workflows that orchestrate domain skills |
| Infra | `leo-infra-*` | Cross-repo adaptation plumbing — adapters, administration, guard, souls |

## Domain Plugins (14)

Core business capabilities that can be orchestrated in use-cases.

| Plugin | Version | Skills | Description |
|---|---|---|---|
| `leo-domain-copywriting` | 0.1.0 | 2 | Copywriting skill catalogue: builder/reviewer split for personal-site copy and work notes. |
| `leo-domain-dev-ex` | 0.7.0 | 8 | DevEx skill packet: codebase health, enforcement discovery, add-skills-to-organization, command-to-skill-alias. (Library — no agent.) |
| `leo-domain-documentation` | 0.1.0 | 3 | Librarian skills catalogue: docs governance, curate-wiki, wiki guidelines. |
| `leo-domain-engineering` | 0.1.0 | 17 | Engineering skills catalogue: backend (serverless, DDD/CQRS), frontend (React, routing, API layer), TypeScript/Zod conventions, security rules, coding principles, component extraction, coder spec-driven workflow, eng reviewer audits. |
| `leo-domain-management` | 0.1.0 | 5 | Management skills: issue assignment, role impersonation, routing, agent behavior rules. |
| `leo-domain-platform` | 0.1.0 | 7 | Platform and release skills catalogue: SST stage ops, ship PRs, promotion PRs, git flow, back-port, hotfix, retarget branch. |
| `leo-domain-product` | 0.1.0 | 0 | Product flow coordination skill: manager-owned flow across product roles — specs, reviews, canvas, prototype, code and review steps. |
| `leo-domain-product-research` | 0.1.0 | 6 | Product research skills catalogue: idea to PRD, PRD to tracker work, tracker issues, PRODUCT.md context, product email practices, PLG, site UI refresh, PRD review. |
| `leo-domain-qa` | 0.1.0 | 7 | Quality assurance skills catalogue: independent verification, test architecture, QA sign-off gate. |
| `leo-domain-security` | 0.1.0 | 2 | Security verification skills catalogue: pre-launch sweep, sign-off gate. |
| `leo-domain-ui-design` | 0.1.0 | 18 | Repo UI design skills: reusable UI/UX and design-system capabilities for building and reviewing designs. |
| `leo-domain-visual` | 0.6.0 | 8 | Visual design foundations shared by every surface: visual foundations, color rules, typography rules, web design rules, slide design rules, visual reviewer, DESIGN.md init. |

## Application Plugin (1)

Use-case workflows that orchestrate domain skills.

| Plugin | Version | Skills | Description |
|---|---|---|---|
| `leo-application` | 0.1.0 | 20 | Request-type use cases for the entry shell: add content, bugfix, create feature, docs consistency audit, refresh UI, refactor, umbrella PR ship, write docs, designer quality review. Routes each request type to the right domain role. |

## Infra Plugins (4)

Cross-repo adaptation plumbing.

| Plugin | Version | Skills | Description |
|---|---|---|---|
| `leo-infra-adapters` | 0.1.0 | 9 | Real adapter skills for outside systems: one adapter per product (Linear, Intercom, Sentry, LaunchDarkly, Slack, Airtable). |
| `leo-infra-administration` | 0.7.0 | 2 | Admin skills for the plugin owner: user-invoked commands and the owner's personal working preferences. |
| `leo-infra-guard` | 0.4.3 | 0 | Leo's guard plugin: SessionStart/PreToolUse/Stop hooks, workflow guards, and Biome GritQL lint plugins. |
| `leo-infra-ports` | 0.1.0 | 6 | Port contracts for outside systems: tracker, support-inbox, error-monitor, library-docs, vocabulary, analytics. |
| `leo-infra-souls` | 0.1.0 | 20 | Agent souls and personas — thin composition layers that load skill catalogues from domain plugins. |

---

See individual plugin pages for skill details:

- **Domain:** [copywriting](plugins/leo-domain-copywriting.md), [dev-ex](plugins/leo-domain-dev-ex.md), [documentation](plugins/leo-domain-documentation.md), [engineering](plugins/leo-domain-engineering.md), [management](plugins/leo-domain-management.md), [platform](plugins/leo-domain-platform.md), [product](plugins/leo-domain-product.md), [product-research](plugins/leo-domain-product-research.md), [qa](plugins/leo-domain-qa.md), [security](plugins/leo-domain-security.md), [ui-design](plugins/leo-domain-ui-design.md), [visual](plugins/leo-domain-visual.md)
- **Application:** [leo-application](plugins/leo-application.md)
- **Infra:** [adapters](plugins/leo-infra-adapters.md), [administration](plugins/leo-infra-administration.md), [guard](plugins/leo-infra-guard.md), [ports](plugins/leo-infra-ports.md), [souls](plugins/leo-infra-souls.md)
