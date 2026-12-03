# api-app-shell — delta

## ADDED Requirements

### Requirement: Fail-fast validated configuration

The API SHALL validate its environment against a zod schema at bootstrap and refuse to
start on an invalid environment with a message naming every offending variable. No code
outside `src/config/` reads `process.env`.

#### Scenario: Invalid environment aborts boot

- **WHEN** the process starts with `PORT=abc`
- **THEN** bootstrap throws before the HTTP listener opens, naming `PORT` in the error

#### Scenario: Defaults applied

- **WHEN** optional variables are absent
- **THEN** documented defaults apply (`PORT=4000`, `NODE_ENV=development`) and boot proceeds

### Requirement: Stable error shape

All error responses SHALL share one JSON body —
`{ statusCode, message, error, path, timestamp }` — produced by a single global
exception filter; unexpected exceptions map to 500 without leaking internals.

#### Scenario: Unknown route

- **WHEN** a client requests a route that does not exist
- **THEN** the response is 404 with the standard error body and the request path

#### Scenario: Unhandled exception

- **WHEN** a controller throws a non-HTTP exception
- **THEN** the response is 500 with the standard body and a generic message, and the
  original error is logged server-side

### Requirement: Request validation

The API SHALL apply a global ValidationPipe (`whitelist: true`, `transform: true`):
requests failing DTO validation receive 400 with field-level messages in the standard
error body.

#### Scenario: Unknown fields stripped, invalid rejected

- **WHEN** a request body contains fields absent from the DTO or failing its rules
- **THEN** unknown fields are stripped and rule violations yield 400 with per-field messages

### Requirement: Health endpoint

The API SHALL expose `GET /health` (unversioned) returning 200 with
`{ status: 'ok', uptime, timestamp }` for orchestrators and uptime checks.

#### Scenario: Health probe

- **WHEN** `GET /health` is requested
- **THEN** the response is 200 with `status: 'ok'`, a numeric `uptime`, and an ISO `timestamp`

### Requirement: Documented versioned API surface

Business routes SHALL live under the `/v1` prefix and be described by an OpenAPI
document served at `/docs` (UI) and `/docs-json` (schema) — the contract later frontend
changes cite in their `design.md` §2.

#### Scenario: OpenAPI document served

- **WHEN** `GET /docs-json` is requested in development
- **THEN** a valid OpenAPI 3 document is returned listing the registered routes

### Requirement: Backend test harness

The workspace SHALL run Jest unit tests beside services and supertest e2e tests
covering: the health endpoint, the standard error shape, and validation rejection.

#### Scenario: E2E suite passes

- **WHEN** `pnpm --filter api test:e2e` runs
- **THEN** health, error-shape, and validation scenarios pass against the bootstrapped app
