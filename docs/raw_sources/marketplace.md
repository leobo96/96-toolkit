# 96-toolkit Marketplace

The 96-toolkit repository distributes **19 plugins** across three layers:

| Layer | Prefix | Purpose |
|---|---|---|
| Domain | `domain-*` | Core orchestratable skills — atomic capabilities that use cases compose |
| Application | `application` | Use-case workflows that orchestrate domain skills |
| Infra | `infra-*` | Cross-repo adaptation plumbing — adapters, administration, guard, souls |

## Domain Plugins (14)

Core business capabilities that can be orchestrated in use-cases.

| Plugin | Version | Skills | Description |
|---|---|---|---|
| `copywriting` | 0.1.0 | 2 | Copywriting skill catalogue: builder/reviewer split for personal-site copy and work notes. |
| `dev-ex` | 0.7.0 | 8 | DevEx skill packet: codebase health, enforcement discovery, skills-organization-adding, command-skill-aliasing. (Library — no agent.) |
| `documentation` | 0.1.0 | 3 | Librarian skills catalogue: docs governance, curate-wiki, wiki guidelines. |
| `engineering` | 0.1.0 | 17 | Engineering skills catalogue: backend (serverless, DDD/CQRS), frontend (React, routing-doing, API layer), TypeScript/Zod conventions, security rules, coding principles, component extraction, coder spec-driven workflow, eng reviewer audits. |
| `management` | 0.1.0 | 5 | Management skills: issue assignment, role impersonation, routing-doing, agent behavior rules. |
| `platform` | 0.1.0 | 7 | Platform and release skills catalogue: SST stage ops, ship PRs, promotion PRs, git flow, back-port, hotfix, retarget branch. |
| `product` | 0.1.0 | 0 | Product flow coordination skill: manager-owned flow across product roles — specs, reviews, canvas, prototype, code and review steps. |
| `product-research` | 0.1.0 | 6 | Product research skills catalogue: idea to PRD, PRD to tracker work, tracker issues, PRODUCT.md context, product email practices, PLG, site UI refresh, PRD review. |
| `qa` | 0.1.0 | 7 | Quality assurance skills catalogue: independent verification, test architecture, QA sign-off gate. |
| `security` | 0.1.0 | 2 | Security verification skills catalogue: pre-launch sweep, sign-off gate. |
| `designing-ui` | 0.1.0 | 18 | Repo UI design skills: reusable UI/UX and design-system capabilities for building and reviewing designs. |
| `visual` | 0.6.0 | 8 | Visual design foundations shared by every surface: visual foundations, color rules, typography rules, web design rules, slide design rules, visual reviewer, DESIGN.md init. |

## Application Plugin (1)

Use-case workflows that orchestrate domain skills.

| Plugin | Version | Skills | Description |
|---|---|---|---|
| `application` | 0.1.0 | 20 | Request-type use cases for the entry shell: add content, bugfix, create feature, docs consistency audit, refresh UI, refactor, umbrella PR ship, write docs, designer quality review. Routes each request type to the right domain role. |

## Infra Plugins (4)

Cross-repo adaptation plumbing.

| Plugin | Version | Skills | Description |
|---|---|---|---|
| `adapters` | 0.1.0 | 9 | Real adapter skills for outside systems: one adapter per product (Linear, Intercom, Sentry, LaunchDarkly, Slack, Airtable). |
| `admin` | 0.7.0 | 2 | Admin skills for the plugin owner: user-invoked commands and the owner's personal working preferences-reading. |
| `guard` | 0.4.3 | 0 | Leo's guard plugin: SessionStart/PreToolUse/Stop hooks, workflow guards, and Biome GritQL lint plugins. |
| `ports` | 0.1.0 | 6 | Port contracts for outside systems: tracker, support-inbox, error-monitor, library-docs, vocabulary, analytics. |
| `souls` | 0.1.0 | 20 | Agent souls and personas — thin composition layers that load skill catalogues from domain plugins. |

---

See individual plugin pages for skill details:

- **Domain:** [copywriting](plugins/copywriting.md), [dev-ex](plugins/dev-ex.md), [documentation](plugins/documentation.md), [engineering](plugins/engineering.md), [management](plugins/management.md), [platform](plugins/platform.md), [product](plugins/product.md), [product-research](plugins/product-research.md), [qa](plugins/qa.md), [security](plugins/security.md), [designing-ui](plugins/designing-ui.md), [visual](plugins/visual.md)
- **Application:** [application](plugins/application.md)
- **Infra:** [adapters](plugins/adapters.md), [administration](plugins/admin.md), [guard](plugins/guard.md), [ports](plugins/ports.md), [souls](plugins/souls.md)
