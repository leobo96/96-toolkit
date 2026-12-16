# engineering

## engineering

# engineering (0.1.0)

Engineering skills catalogue: product-engineering rules for backend (serverless, DDD/CQRS), frontend (React, routing, API layer, craft, Storybook), TypeScript and Zod conventions, security rules, coding principles, component extraction, coder spec-driven workflow, and eng reviewer audits.

Source: `./plugins/engineering`

## Skills (17)

- [`product-eng-app-routing-rules`](skills/product-eng-app-routing-rules.md) — Use when writing or reviewing routing code - TanStack Router code-based route trees, layout guards, typed navigation and the link wrapper, or Next.js Pages Router pages, query params, auth and navigation callbacks. Pages layer vs framework-agnostic modules.
- [`product-eng-auth`](skills/product-eng-auth.md) — Use when implementing authentication with Better Auth in a TypeScript app - sign-in, email and password, two-factor, organizations and roles, session and CSRF security, or creating an auth layer.
- [`product-eng-coder-spec-driven`](skills/product-eng-coder-spec-driven.md) — Use when implementing or refactoring code as a coder subagent (backend, frontend or any other type) - research, scope, spec-first, verification, git and report rules shared by every coder.
- [`product-eng-coding-principles`](skills/product-eng-coding-principles.md) — Use when designing classes or layers, deciding whether to add an abstraction, dependency, flag or config option, writing a plan or PR description, or reviewing a change for scope creep. OOP, architecture, simplicity and surgical-change rules.
- [`product-eng-ddd-cqrs-backend`](skills/product-eng-ddd-cqrs-backend.md) — Use when writing or reviewing backend TypeScript organised as DDD/CQRS modules with constructor DI - module folders, public index, aggregates, entities, serializers, repositories, command and query handlers, engines, module interfaces, read-schema naming.
- [`product-eng-email`](skills/product-eng-email.md) — Use when building email features in code - templates, sending and receiving through the repo's email provider, webhooks, retries and idempotency, suppression, deliverability and sender authentication.
- [`product-eng-extract-components`](skills/product-eng-extract-components.md) — Use when extracting reusable components or ui-designer tokens from an app codebase, consolidating duplicated UI, or setting up or restructuring a component library or ui-designer system (tokens, variants, a11y, Storybook, packaging, adoption).
- [`product-eng-frontend-api-layer`](skills/product-eng-frontend-api-layer.md) — Use when writing or reviewing TanStack Query hooks, query/command files, cache keys, mock fixtures for fetched shapes, optimistic mutations, mutation toasts, react-hook-form field naming, or frontend error reporting. The user's API-layer conventions.
- [`product-eng-frontend-craft-rules`](skills/product-eng-frontend-craft-rules.md) — Use when building or reviewing frontend UI code for speed (long lists, fonts, layout shift), forms and inputs, touch and keyboard access, mobile-web quirks, cleaning up AI-written code, or the standards a UI diff review applies.
- [`product-eng-react-component-rules`](skills/product-eng-react-component-rules.md) — Use when writing or reviewing React 19 + TypeScript + Tailwind UI code - components, pages, containers/presentational splits, forms, contexts, module layout, ui-designer tokens, layout or motion. Component, page-architecture and styling conventions.
- [`product-eng-reviewer-convention-audit`](skills/product-eng-reviewer-convention-audit.md) — Use when auditing the current git diff against this repo's committed conventions (CLAUDE.md, .claude/rules/*.md) and reporting violations as file:line with a suggested fix.
- [`product-eng-reviewer-frontend-load-speed`](skills/product-eng-reviewer-frontend-load-speed.md) — Use when building or reviewing frontend screens for perceived speed (loading states, prefetching, optimistic updates, parallel reads) or code that fetches, caches, persists, saves or redirects on server data (save panels, failure cases).
- [`product-eng-security-rules`](skills/product-eng-security-rules.md) — Use when writing or reviewing code that takes untrusted input, loads a record for a caller, stores or sends personal data, sets headers or CORS, or adds a dependency; threat model and resource-ownership rules.
- [`product-eng-serverless-backend`](skills/product-eng-serverless-backend.md) — Use when writing or reviewing AWS Lambda entry points, SST stacks/env wiring, Hono routes, DynamoDB repositories (keys, query vs scan, filters, read-boundary normalization), or tests that touch DI/router/listener wiring. The user's backend glue rules.
- [`product-eng-storybook-rules`](skills/product-eng-storybook-rules.md) — Use when writing or reviewing Storybook stories, i18n glossary implementation, shadcn primitive wrappers, test providers, or test copy assertions. The coder's Storybook and UI-copy mechanics.
- [`product-eng-typescript-rules`](skills/product-eng-typescript-rules.md) — Use when writing or reviewing TypeScript that writes comments, declares constants, enum-like unions, zod enums, money fields, or groups/tallies collections. The user's naming and typing conventions beyond the always-loaded core.
- [`product-eng-zod-schema-rules`](skills/product-eng-zod-schema-rules.md) — Use when writing or reviewing zod schemas for entities, add/edit commands, read models, forms, or repo input types. The user's Base/Read pair, Required/Clearable/Stated split, nullable vs optional rules.


---

## Plugin: `engineering`

**17 skill(s):**

- [`product-eng-app-routing-rules`](skills/product-eng-app-routing-rules.md)
- [`product-eng-auth`](skills/product-eng-auth.md)
- [`product-eng-coder-spec-driven`](skills/product-eng-coder-spec-driven.md)
- [`product-eng-coding-principles`](skills/product-eng-coding-principles.md)
- [`product-eng-ddd-cqrs-backend`](skills/product-eng-ddd-cqrs-backend.md)
- [`product-eng-email`](skills/product-eng-email.md)
- [`product-eng-extract-components`](skills/product-eng-extract-components.md)
- [`product-eng-frontend-api-layer`](skills/product-eng-frontend-api-layer.md)
- [`product-eng-frontend-craft-rules`](skills/product-eng-frontend-craft-rules.md)
- [`product-eng-react-component-rules`](skills/product-eng-react-component-rules.md)
- [`product-eng-reviewer-convention-audit`](skills/product-eng-reviewer-convention-audit.md)
- [`product-eng-reviewer-frontend-load-speed`](skills/product-eng-reviewer-frontend-load-speed.md)
- [`product-eng-security-rules`](skills/product-eng-security-rules.md)
- [`product-eng-serverless-backend`](skills/product-eng-serverless-backend.md)
- [`product-eng-storybook-rules`](skills/product-eng-storybook-rules.md)
- [`product-eng-typescript-rules`](skills/product-eng-typescript-rules.md)
- [`product-eng-zod-schema-rules`](skills/product-eng-zod-schema-rules.md)
