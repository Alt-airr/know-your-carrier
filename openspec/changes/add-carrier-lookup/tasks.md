# Tasks: add-carrier-lookup

## 1. Shared library (packages/fmcsa-client)

- [ ] 1.1 [infra] Scaffold the `@kyc/fmcsa-client` workspace: package.json (build/typecheck/lint/test), tsconfig + build tsconfig (CommonJS `dist`), jest, eslint
- [ ] 1.2 [infra] Identifier parsing: `parseCarrierIdentifier` accepting `MC-123456` / `mc 123456` / `USDOT1234567` / bare digits, with range limits and a typed parse failure
- [ ] 1.3 [infra] Zod schemas for the QCMobile envelope and carrier payload; `normalizeCarrier` producing `INormalizedCarrier` (identity, authority, insurance, fleet, safety, address)
- [ ] 1.4 [infra] `FmcsaClient` with injected `fetchFn`: lookup by DOT, lookup by docket, typed errors (not found, auth, unavailable, malformed response)
- [ ] 1.5 [infra] Unit specs for identifier parsing, normalisation, and every client failure path — no network

## 2. Backend (apps/api)

- [ ] 2.1 [BE] Config: `FMCSA_WEB_KEY` in the zod env schema (required in production only), `fmcsa` config namespace, `.env.example` entry
- [ ] 2.2 [BE] `carriers` module: path-parameter DTO, `CarrierProfileResponseDto` mirroring the normalised model, controller with full Swagger annotation, service delegating to the client provider
- [ ] 2.3 [BE] Service: identifier parsing, DOT and docket lookup paths, FMCSA errors mapped onto HTTP outcomes (404 / 502 / 503), missing-key 503; unit spec with a mocked client
- [ ] 2.4 [BE] Register the module in `AppModule`; e2e coverage: 200 profile, 404 unknown carrier, 400 malformed identifier, 503 without a configured key

## 3. Frontend (apps/web)

- [ ] 3.1 [FE] `models/carrier.model.ts` endpoint factory, `api/carrier.api.ts`, carrier types in `shared/types`, `/carrier/[identifier]` route constant
- [ ] 3.2 [FE] `CarrierSearch` module: slice (input, validation), `SearchForm` component, container navigating to the profile route, container test
- [ ] 3.3 [FE] `CarrierProfile` module: async slice (`isLoading` / `error`), profile components (header, authority badge, fact sections, disclaimer), container, page, container test
- [ ] 3.4 [FE] Translation keys for search, profile, and every failure state in `public/locales/en`

## 4. Hardening and closure

- [ ] 4.1 [infra] Edge cases: blank and whitespace-only input, leading zeros, oversized numbers, stale responses on fast re-navigation
- [ ] 4.2 [infra] `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build` green from the root; sync specs and archive the change
