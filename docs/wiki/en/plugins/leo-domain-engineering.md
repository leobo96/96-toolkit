# leo-domain-engineering

## leo-domain-engineering

# leo-domain-engineering (0.1.0)

Engineering skills catalogue: product-engineering rules for backend (serverless, DDD/CQRS), frontend (React, routing, API layer, craft, Storybook), TypeScript and Zod conventions, security rules, coding principles, component extraction, coder spec-driven workflow, and eng reviewer audits.

Source: `./plugins/leo-domain-engineering`

## Skills (17)

- [`leo-product-eng-app-routing-rules`](skills/leo-product-eng-app-routing-rules/) — Use when writing or reviewing routing code - TanStack Router code-based route trees, layout guards, typed navigation and the link wrapper, or Next.js Pages Router pages, query params, auth and navigation callbacks. Pages layer vs framework-agnostic modules.
- [`leo-product-eng-auth`](skills/leo-product-eng-auth/) — Use when implementing authentication with Better Auth in a TypeScript app - sign-in, email and password, two-factor, organizations and roles, session and CSRF security, or creating an auth layer.
- [`leo-product-eng-coder-spec-driven`](skills/leo-product-eng-coder-spec-driven/) — Use when implementing or refactoring code as a coder subagent (backend, frontend or any other type) - research, scope, spec-first, verification, git and report rules shared by every coder.
- [`leo-product-eng-coding-principles`](skills/leo-product-eng-coding-principles/) — Use when designing classes or layers, deciding whether to add an abstraction, dependency, flag or config option, writing a plan or PR description, or reviewing a change for scope creep. OOP, architecture, simplicity and surgical-change rules.
- [`leo-product-eng-ddd-cqrs-backend`](skills/leo-product-eng-ddd-cqrs-backend/) — Use when writing or reviewing backend TypeScript organised as DDD/CQRS modules with constructor DI - module folders, public index, aggregates, entities, serializers, repositories, command and query handlers, engines, module interfaces, read-schema naming.
- [`leo-product-eng-email`](skills/leo-product-eng-email/) — Use when building email features in code - templates, sending and receiving through the repo's email provider, webhooks, retries and idempotency, suppression, deliverability and sender authentication.
- [`leo-product-eng-extract-components`](skills/leo-product-eng-extract-components/) — Use when extracting reusable components or leo-ui-designer tokens from an app codebase, consolidating duplicated UI, or setting up or restructuring a component library or leo-ui-designer system (tokens, variants, a11y, Storybook, packaging, adoption).
- [`leo-product-eng-frontend-api-layer`](skills/leo-product-eng-frontend-api-layer/) — Use when writing or reviewing TanStack Query hooks, query/command files, cache keys, mock fixtures for fetched shapes, optimistic mutations, mutation toasts, react-hook-form field naming, or frontend error reporting. The user's API-layer conventions.
- [`leo-product-eng-frontend-craft-rules`](skills/leo-product-eng-frontend-craft-rules/) — Use when building or reviewing frontend UI code for speed (long lists, fonts, layout shift), forms and inputs, touch and keyboard access, mobile-web quirks, cleaning up AI-written code, or the standards a UI diff review applies.
- [`leo-product-eng-react-component-rules`](skills/leo-product-eng-react-component-rules/) — Use when writing or reviewing React 19 + TypeScript + Tailwind UI code - components, pages, containers/presentational splits, forms, contexts, module layout, leo-ui-designer tokens, layout or motion. Component, page-architecture and styling conventions.
- [`leo-product-eng-reviewer-convention-audit`](skills/leo-product-eng-reviewer-convention-audit/) — Use when auditing the current git diff against this repo's committed conventions (CLAUDE.md, .claude/rules/*.md) and reporting violations as file:line with a suggested fix.
- [`leo-product-eng-reviewer-frontend-load-speed`](skills/leo-product-eng-reviewer-frontend-load-speed/) — Use when building or reviewing frontend screens for perceived speed (loading states, prefetching, optimistic updates, parallel reads) or code that fetches, caches, persists, saves or redirects on server data (save panels, failure cases).
- [`leo-product-eng-security-rules`](skills/leo-product-eng-security-rules/) — Use when writing or reviewing code that takes untrusted input, loads a record for a caller, stores or sends personal data, sets headers or CORS, or adds a dependency; threat model and resource-ownership rules.
- [`leo-product-eng-serverless-backend`](skills/leo-product-eng-serverless-backend/) — Use when writing or reviewing AWS Lambda entry points, SST stacks/env wiring, Hono routes, DynamoDB repositories (keys, query vs scan, filters, read-boundary normalization), or tests that touch DI/router/listener wiring. The user's backend glue rules.
- [`leo-product-eng-storybook-rules`](skills/leo-product-eng-storybook-rules/) — Use when writing or reviewing Storybook stories, i18n glossary implementation, shadcn primitive wrappers, test providers, or test copy assertions. The coder's Storybook and UI-copy mechanics.
- [`leo-product-eng-typescript-rules`](skills/leo-product-eng-typescript-rules/) — Use when writing or reviewing TypeScript that writes comments, declares constants, enum-like unions, zod enums, money fields, or groups/tallies collections. The user's naming and typing conventions beyond the always-loaded core.
- [`leo-product-eng-zod-schema-rules`](skills/leo-product-eng-zod-schema-rules/) — Use when writing or reviewing zod schemas for entities, add/edit commands, read models, forms, or repo input types. The user's Base/Read pair, Required/Clearable/Stated split, nullable vs optional rules.


---

## Plugin: `leo-domain-engineering`

**17 skill(s):**

- [`leo-product-eng-app-routing-rules`](skills/leo-product-eng-app-routing-rules.md)
- [`leo-product-eng-auth`](skills/leo-product-eng-auth.md)
- [`leo-product-eng-coder-spec-driven`](skills/leo-product-eng-coder-spec-driven.md)
- [`leo-product-eng-coding-principles`](skills/leo-product-eng-coding-principles.md)
- [`leo-product-eng-ddd-cqrs-backend`](skills/leo-product-eng-ddd-cqrs-backend.md)
- [`leo-product-eng-email`](skills/leo-product-eng-email.md)
- [`leo-product-eng-extract-components`](skills/leo-product-eng-extract-components.md)
- [`leo-product-eng-frontend-api-layer`](skills/leo-product-eng-frontend-api-layer.md)
- [`leo-product-eng-frontend-craft-rules`](skills/leo-product-eng-frontend-craft-rules.md)
- [`leo-product-eng-react-component-rules`](skills/leo-product-eng-react-component-rules.md)
- [`leo-product-eng-reviewer-convention-audit`](skills/leo-product-eng-reviewer-convention-audit.md)
- [`leo-product-eng-reviewer-frontend-load-speed`](skills/leo-product-eng-reviewer-frontend-load-speed.md)
- [`leo-product-eng-security-rules`](skills/leo-product-eng-security-rules.md)
- [`leo-product-eng-serverless-backend`](skills/leo-product-eng-serverless-backend.md)
- [`leo-product-eng-storybook-rules`](skills/leo-product-eng-storybook-rules.md)
- [`leo-product-eng-typescript-rules`](skills/leo-product-eng-typescript-rules.md)
- [`leo-product-eng-zod-schema-rules`](skills/leo-product-eng-zod-schema-rules.md)
