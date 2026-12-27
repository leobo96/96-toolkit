# engineering

## engineering

# engineering (1.0.0)

Engineering skills, including product-engineering rules for backend (serverless, DDD/CQRS), frontend (React, routing-doing, API layer, craft, Storybook), TypeScript and Zod conventions, security rules, coding principles, component extraction, the coder spec-driven workflow, and eng reviewer audits.

Source: `./plugins/engineering`

## Skills (20)

- [`app-routing-rules`](skills/app-routing-rules.md) — Use when writing or reviewing routing-doing code - TanStack Router code-based route trees, layout guards, typed navigation and the link wrapper, or Next.js Pages Router pages, query params, auth and navigation callbacks. Pages layer vs framework-agnostic modules.
- [`auth-rules`](skills/auth-rules.md) — Use when implementing authentication with Better Auth in a TypeScript app - sign-in, email and password, two-factor, organizations and roles, session and CSRF security, or creating an auth layer.
- [`cache-adding`](skills/cache-adding.md) — Use when adding or changing a cache for backend reads (a catalog, rates, a directory, a slow shared lookup), or when asked to speed up a route "with a cache". Redis through the repo's cache wrapper, never a hand-written in-memory cache, and a request in the API collection that invalidates it.
- [`component-extracting`](skills/component-extracting.md) — Use when extracting a reusable component or design token, consolidating duplicated UI, or setting up or auditing a component library: tokens, variants, a11y, Storybook, packaging, adoption.
- [`convention-auditing`](skills/convention-auditing.md) — Use when auditing the current git diff against this repo's committed conventions (CLAUDE.md, .claude/rules/*.md) and reporting violations as file:line with a suggested fix.
- [`ddd-cqrs-rules`](skills/ddd-cqrs-rules.md) — Use when writing or reviewing backend TypeScript organised as DDD/CQRS modules with constructor DI - module folders, public index, aggregates, entities, serializers, repositories, command and query handlers, engines, module interfaces, read-schema naming.
- [`email-rules`](skills/email-rules.md) — Use when building email features in code - templates, sending and receiving through the repo's email provider, webhooks, retries and idempotency, suppression, deliverability and sender authentication.
- [`eng-agent-soul`](skills/eng-agent-soul.md) — Use when implementing backend and frontend code — DDD/CQRS, React, TypeScript
- [`eng-reviewer-agent-soul`](skills/eng-reviewer-agent-soul.md) — Use when auditing code diffs against conventions and frontend load speed
- [`frontend-api-rules`](skills/frontend-api-rules.md) — Use when writing or reviewing TanStack Query hooks, query/command files, cache keys, mock fixtures for fetched shapes, optimistic mutations, mutation toasts, react-hook-form field naming, or frontend error reporting. The user's API-layer conventions.
- [`frontend-craft-rules`](skills/frontend-craft-rules.md) — Use when building or reviewing frontend UI code for speed (long lists, fonts, layout shift), forms and inputs, touch and keyboard access, mobile-web quirks, animation code, stacking and first paint, stale or failed requests, cleaning up AI-written code, or the standards a UI diff review applies.
- [`load-speed-reviewing`](skills/load-speed-reviewing.md) — Use when building or reviewing frontend screens for perceived speed (loading states, prefetching, optimistic updates, parallel reads) or code that fetches, caches, persists, saves or redirects on server data (save panels, failure cases).
- [`principles-coding`](skills/principles-coding.md) — Use when designing classes or layers, deciding whether to add an abstraction, dependency, flag or config option, writing a plan or PR description, or reviewing a change for scope creep. OOP, architecture, simplicity and surgical-change rules.
- [`react-component-rules`](skills/react-component-rules.md) — Use when writing or reviewing React 19 + TypeScript + Tailwind UI code - components, pages, containers/presentational splits, forms, contexts, module layout, ui-designer tokens, layout or motion. Component, page-architecture and styling conventions.
- [`security-rules`](skills/security-rules.md) — Use when writing or reviewing code that takes untrusted input, loads a record for a caller, stores or sends personal data, sets headers or CORS, or adds a dependency; threat model and resource-ownership rules.
- [`serverless-rules`](skills/serverless-rules.md) — Use when writing or reviewing AWS Lambda entry points, SST stacks/env wiring, Hono routes, DynamoDB repositories (keys, query vs scan, filters, read-boundary normalization), or tests that touch DI/router/listener wiring. The user's backend glue rules.
- [`spec-driven-coding`](skills/spec-driven-coding.md) — Use when implementing or refactoring code as a coder subagent (backend, frontend or any other type) - research, scope, spec-first, verification, git and report rules shared by every coder.
- [`storybook-rules`](skills/storybook-rules.md) — Use when writing or reviewing Storybook stories, i18n glossary implementation, shadcn primitive wrappers, test providers, or test copy assertions. The coder's Storybook and UI-copy mechanics.
- [`typescript-rules`](skills/typescript-rules.md) — Use when writing or reviewing TypeScript that writes comments, declares constants, enum-like unions, zod enums, money fields, or groups/tallies collections. The user's naming and typing conventions beyond the always-loaded core.
- [`zod-schema-rules`](skills/zod-schema-rules.md) — Use when writing or reviewing zod schemas for entities, add/edit commands, read models, forms, or repo input types. The user's Base/Read pair, Required/Clearable/Stated split, nullable vs optional rules.

## Commands (1)


## Agents (2)

- [`eng-reviewer`](agents/eng-reviewer.md) — Eng-reviewer agent: audits code diffs against committed conventions (convention audit) and reviews frontend perceived speed (load speed). Sidecar oversight of the coder work — reviews what the coder produces, never downstream; never writes production code.
- [`eng`](agents/eng.md) — Coder agent: implements backend and frontend code — DDD/CQRS/FCIS backend modules, app routing-doing, React components, frontend API layer, serverless backend, TypeScript and Zod conventions. Never designs; never reviews its own work.


---

## Plugin: `engineering`

**20 skill(s):**

- [`app-routing-rules`](skills/app-routing-rules.md)
- [`auth-rules`](skills/auth-rules.md)
- [`cache-adding`](skills/cache-adding.md)
- [`component-extracting`](skills/component-extracting.md)
- [`convention-auditing`](skills/convention-auditing.md)
- [`ddd-cqrs-rules`](skills/ddd-cqrs-rules.md)
- [`email-rules`](skills/email-rules.md)
- [`eng-agent-soul`](skills/eng-agent-soul.md)
- [`eng-reviewer-agent-soul`](skills/eng-reviewer-agent-soul.md)
- [`frontend-api-rules`](skills/frontend-api-rules.md)
- [`frontend-craft-rules`](skills/frontend-craft-rules.md)
- [`load-speed-reviewing`](skills/load-speed-reviewing.md)
- [`principles-coding`](skills/principles-coding.md)
- [`react-component-rules`](skills/react-component-rules.md)
- [`security-rules`](skills/security-rules.md)
- [`serverless-rules`](skills/serverless-rules.md)
- [`spec-driven-coding`](skills/spec-driven-coding.md)
- [`storybook-rules`](skills/storybook-rules.md)
- [`typescript-rules`](skills/typescript-rules.md)
- [`zod-schema-rules`](skills/zod-schema-rules.md)
