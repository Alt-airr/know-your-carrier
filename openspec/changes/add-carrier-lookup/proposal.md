# Proposal: add-carrier-lookup

## Why

The shell boots but answers no product question. The first thing a broker needs — and the
first thing that makes the repo worth citing — is the lookup itself: type an MC or DOT
number, get back that carrier's public FMCSA record in one readable page. Everything
later in the roadmap (history snapshots, risk flags, the weekly dataset) is a layer on
top of this path, so the path has to exist and be correct first: identifier parsing, a
typed client over the public QCMobile API, a documented HTTP contract, and a UI that
survives a missing carrier as calmly as a found one.

## What Changes

- New package `packages/fmcsa-client`: identifier parsing (`MC-123456`, `1234567`,
  `USDOT 123`), a typed QCMobile client, schema-validated response parsing, and
  normalisation of the raw census payload into one domain model shared by both apps.
- New backend capability: `GET /v1/carriers/:identifier` — validated path parameter,
  carrier profile response, FMCSA failures mapped onto the API's standard error body,
  documented in Swagger as the contract the frontend cites.
- New frontend capability: a search entry on the index page that routes to
  `/carrier/[identifier]`, and a carrier profile page rendering identity, authority,
  insurance, fleet, and safety facts with loading / empty / error states.
- Configuration: `FMCSA_WEB_KEY` joins the zod environment schema — required in
  production, optional in development and test so the repo stays clonable without a key.

## Capabilities

### New Capabilities

- `fmcsa-client`: a standalone, publishable library that turns a user-typed identifier
  and a FMCSA webkey into a normalised carrier record, with typed failures.
- `carrier-lookup-api`: the HTTP surface for a single carrier lookup, including the
  error contract for not-found, upstream-unavailable, and malformed identifiers.
- `carrier-lookup-ui`: search entry plus carrier profile page, observable in a browser.

### Modified Capabilities

- `api-app-shell`: the environment schema gains an FMCSA credential and a configuration
  namespace; no change to boot semantics beyond one more validated variable.

## Impact

- New workspace `packages/fmcsa-client` (`@kyc/fmcsa-client`), consumed by `apps/api`;
  it is the first entry under `packages/*` and sets the pattern for `scoring`.
- `apps/api`: new `carriers` module; `AppModule` registers it; `.env.example` documents
  the webkey.
- `apps/web`: new `CarrierSearch` and `CarrierProfile` modules, new route
  `/carrier/[identifier]`, new store slices, new translation keys.
- Deliberately deferred: no database and no persisted snapshots (`add-ingest-pipeline`),
  no risk scoring and no flags (`add-risk-scoring`), no name search, no caching layer,
  no rate limiting.
