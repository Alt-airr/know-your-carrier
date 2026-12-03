# Proposal: add-base-setup

## Why

Know Your Carrier needs a monorepo foundation before any domain feature (carrier lookup,
scoring, ingest) can be specced: a frontend shell with state management, theming, i18n,
an HTTP client and shared components, and a backend shell with validated configuration,
error shaping, health checks and a documented API surface. Doing this as the first
OpenSpec change establishes the SDD loop itself: every later change builds on these
conventions instead of re-deciding them.

## What Changes

- New pnpm monorepo wiring: `apps/web`, `apps/api`, shared root toolchain
  (`typecheck` / `lint` / `test` / `build` / `format` fan-out).
- New `apps/web`: Next.js (Pages Router) + TypeScript strict + styled-components (SSR),
  Redux Toolkit store with typed hooks, shared HTTP client, theme tokens + accessors,
  own i18n dictionary (`en`), base shared components (Button, Spinner, EmptyState),
  Jest + Testing Library setup.
- New `apps/api`: NestJS 11 skeleton — zod-validated environment config (fail-fast
  boot), global ValidationPipe, global exception filter with a stable error body,
  request logging interceptor, `/health` endpoint, Swagger at `/docs`, `/v1` API
  prefix, Jest unit + supertest e2e setup.
- No domain endpoints, no database, no FMCSA integration — explicitly deferred to the
  next changes (`add-carrier-lookup`, `add-ingest-pipeline`).

## Capabilities

### New Capabilities

- `web-app-shell`: frontend foundation — store, theming, i18n, HTTP client, shared
  components, testing harness; observable as a rendering index page and passing checks.
- `api-app-shell`: backend foundation — validated config, error shape, health endpoint,
  OpenAPI docs; observable over HTTP.

### Modified Capabilities

(none — first change in the repo)

## Impact

- New workspaces `apps/web`, `apps/api`; root `package.json`, `pnpm-workspace.yaml`,
  `tsconfig.base.json` already scaffolded by tooling init.
- New dependencies: next/react/styled-components/@reduxjs/toolkit (web);
  @nestjs/* 11, zod, class-validator/transformer, @nestjs/swagger (api);
  jest/testing-library/supertest (dev).
- The frontend's future API layer will cite the Swagger contract introduced here
  (`design.md` §2 of later changes).
- `packages/*` stays empty in this change.
