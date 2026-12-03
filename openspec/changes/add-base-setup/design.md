# Design: add-base-setup

## Context

Fresh repo. Tooling (OpenSpec, build-kit, pnpm workspaces, root toolchain) is already
initialised; `apps/*` are empty. Conventions of record: root `CLAUDE.md`. Product spec
of record: `rockyroad/portfolio/specs/01-carrier-fraud.md`. Solo developer, free-tier
infra, all public text in English.

## Goals / Non-Goals

**Goals:**

- A frontend shell any later feature change can build on without re-deciding stack
  questions: store, theme, i18n, HTTP, shared components, tests.
- A backend shell with senior-grade operational hygiene: fail-fast config, one error
  shape, request validation, health, OpenAPI.
- Both apps green on `typecheck · lint · test · build` from the repo root.

**Non-Goals:**

- No domain features: no carrier endpoints, no FMCSA client, no scoring, no DB, no
  Postgres/ORM decision (deferred to `add-ingest-pipeline` where the data model lives).
- No auth, no deployment configuration, no `packages/*` content.
- No visual design — base components are conventions-compliant placeholders, not a
  design system.

## Decisions

1. **Versions mirror a known-good profile**: Next 15 / React 19 / styled-components 6 /
   RTK 2 / TS 5.7 / Jest 29 — the stack already proven under these conventions in a
   sibling repo; no version experiments inside a foundation change.
2. **Frontend i18n is a hand-rolled dictionary** (`config/i18n.ts` + JSON namespaces
   under `public/locales/en`), not next-i18next: one locale at launch, zero runtime
   deps, same `useTranslation(namespace)` call-shape if a library replaces it later.
3. **HTTP client is a thin `fetch` wrapper** (`shared/utils/http.ts`) with a typed
   `HttpError` — no axios; RTK thunks call it directly.
4. **API base URL** reaches the client via `NEXT_PUBLIC_API_URL` (default
   `http://localhost:4000`), read in one place (`config/env.ts`).
5. **NestJS on Express, Nest 11**, standard platform; no Fastify until a measured need.
6. **Config module**: `@nestjs/config` + zod `validate()` — schema in
   `src/config/env.ts`, typed accessor namespaces per concern. `forbidNonWhitelisted`
   stays off at the pipe level (strip, don't reject unknowns) — rejection reserved for
   a future hardened mode.
7. **Error filter** implements the spec'd body; validation errors keep class-validator's
   per-field messages array in `message`.
8. **Logging**: Nest's built-in `Logger` + a request logging interceptor (method, path,
   status, duration). pino deferred until ingest exists — no premature infra.
9. **API versioning** via global prefix `v1` with `/health` excluded, rather than Nest
   URI versioning — one mechanism fewer; revisit if v2 ever materialises.
10. **Jest everywhere** (ts-jest on the api, next/jest on the web) so one mental model
    covers the monorepo; e2e via supertest against a bootstrapped Nest app, no network.

## Risks / Trade-offs

- React 19 + styled-components SSR requires the documented `_document` setup; mitigated
  by a scenario asserting server-rendered styles.
- Hand-rolled i18n means no plural rules — acceptable for `en`-only shell; revisit at
  the first pluralised string.
- Strict root `tsconfig.base.json` (`noUncheckedIndexedAccess`) will make some later
  data-wrangling code verbose; accepted deliberately for a data-correctness product.
- Running two apps in one Jest invocation from the root relies on per-workspace
  configs — kept independent (`pnpm -r test`) to avoid a root-level Jest projects file.
