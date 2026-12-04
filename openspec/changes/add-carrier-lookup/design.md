# Design: add-carrier-lookup

## Context

`add-base-setup` left two shells and an empty `packages/`. This change cuts the first
vertical slice through all three: library → API → UI. The upstream is FMCSA's public
QCMobile service (`https://mobile.fmcsa.dot.gov/qc/services`), which answers with a
`{ content, retrievalDate }` envelope and needs a free `webKey` query parameter. Field
names there are census-era and inconsistent (`phyStreet`, `commonAuthorityStatus`,
`totalPowerUnits`); nothing downstream should see them.

## Goals / Non-Goals

**Goals:**

- One normalised carrier model, defined once in the library, flowing unchanged through
  the API response and into the UI.
- Identifier handling that matches how people actually type: `MC-123456`, `mc123456`,
  `USDOT 1234567`, or bare digits.
- Upstream failures become deliberate, documented HTTP outcomes — never a 500 leak.
- The repo stays clonable and green without an FMCSA key: no key means no network in
  tests, and a clear 503 at runtime instead of a boot failure in development.

**Non-Goals:**

- No persistence, no snapshot history, no cross-carrier links — the very things that
  make the product distinctive all need the ingest pipeline first.
- No risk flags. A profile page that shows facts without a verdict is honest; a verdict
  computed from a single live snapshot would not be.
- No name search, no autocomplete, no pagination.

## Decisions

1. **The library owns the domain model, not the API.** `INormalizedCarrier` lives in
   `@kyc/fmcsa-client`; the Nest DTO mirrors it for Swagger purposes only. A TMS author
   installing the package gets the same shape the website renders, which is the whole
   point of shipping a package.
2. **Zod parses the upstream payload.** QCMobile omits fields unpredictably; hand-rolled
   narrowing over ~30 optional fields would be noise. Zod is already in the API's
   dependency tree, and a schema failure becomes `FmcsaResponseError` rather than an
   undefined deep in the UI.
3. **`fetch` is injected, not imported.** The client takes an optional `fetchFn`, so
   unit tests pass a stub and no test touches the network. Node 20+ ships `fetch`
   globally, so the default costs nothing.
4. **The package builds to CommonJS `dist/`.** Nest compiles with `tsc` and runs
   `node dist/main.js`; consuming raw TypeScript across workspace boundaries would drag
   the API's emit layout out of shape. A `prepare` script keeps a fresh clone working
   after `pnpm install`.
5. **Identifier parsing is strict about meaning, lenient about form.** Prefix and
   separators are normalised away, but a DOT number is capped at 8 digits and an MC
   docket at 7 — out-of-range input is a `400`, not an upstream round trip.
6. **MC lookups go through the docket endpoint and may be ambiguous.** QCMobile returns
   a list for a docket number; zero results is a 404, more than one is still a 404 with
   a distinct message rather than an arbitrary pick.
7. **The webkey is required only in production.** `superRefine` on the env schema keeps
   `pnpm --filter api dev` usable for contributors without credentials; the service
   answers `503` with an explicit message when the key is absent.
8. **Error mapping is a single switch in the service.** `FmcsaNotFoundError` → 404,
   `FmcsaAuthError` → 502 (our credential is wrong, not the caller's fault),
   `FmcsaUnavailableError` → 503, `FmcsaResponseError` → 502. The controller stays thin.
9. **The frontend splits search from profile.** `CarrierSearch` is synchronous — input,
   validation, navigation — so it carries no `isLoading`. `CarrierProfile` owns the
   async slice with `isLoading` / `error` and is the only consumer of `CarrierAPI`.
10. **The profile page is client-rendered for now.** SSR of a public, indexable report
    page is a real goal from the product spec, but it belongs with caching and the
    database; doing it against a rate-limited upstream on every crawl would be
    irresponsible. Noted here so the later change has a reason to cite.

## Risks / Trade-offs

- **Upstream shape drift.** QCMobile has no versioning guarantee; a renamed field turns
  into a parse error rather than silent `undefined`. Accepted: loud is better than
  wrong for a data-correctness product.
- **Rate limits are unknown-ish.** Without caching, a popular profile page hits FMCSA on
  every view. Acceptable at zero traffic; the ingest change replaces live reads with
  stored snapshots.
- **Single-snapshot profiles can mislead.** A carrier looks fine today because the page
  cannot see that authority was revoked twice last year. The page therefore states what
  it is — a live FMCSA snapshot — and the disclaimer ships with it.
- **Docket ambiguity is rare but real** (reassigned MC numbers). Returning 404 with a
  specific message trades convenience for never showing the wrong company.
