# Tasks: add-base-setup

## 1. Frontend workspace (apps/web)

- [x] 1.1 [FE] Scaffold Next.js Pages Router workspace: package.json (scripts: dev/build/typecheck/lint/lint:fix/format/test), tsconfig (strict, `@/*` aliases), next.config, eslint, jest config + setup
- [x] 1.2 [FE] Theme: `shared/theme/tokens.ts` (colours, font styles) + accessors `pickThemeColor` / `pickThemeFontStyles` / `pickThemeShadow`, global styles, `_document.tsx` with styled-components SSR, `_app.tsx` with GlobalStyle (token accessors import tokens directly — no ThemeProvider needed)
- [x] 1.3 [FE] Store: RTK store, typed `useAppDispatch` / `useAppState`, demo `app` slice (`isLoading`/`error`, health thunk), memoised selectors
- [x] 1.4 [FE] HTTP client `shared/utils/http.ts` with typed `HttpError`; `config/env.ts` (NEXT_PUBLIC_API_URL); endpoint factory `models/health.model.ts`; `api/health.api.ts`
- [x] 1.5 [FE] i18n: `config/i18n.ts`, `useTranslation` hook, `public/locales/en/common.json`
- [x] 1.6 [FE] Shared components `Button` / `Spinner` / `EmptyState` (+Style.ts), barrel via `dynamic()`
- [x] 1.7 [FE] Home module: `modules/Home` (feature slice re-export, HomeView component, HomeContainer + test), index page wires container; container test: dispatch on mount, loading, error (real store, mocked fetch)

## 2. Backend workspace (apps/api)

- [x] 2.1 [BE] Scaffold NestJS 11 workspace: package.json (scripts: dev/build/typecheck/lint/lint:fix/test/test:e2e), tsconfig, eslint, jest configs, `.env.example`
- [x] 2.2 [BE] Config: zod env schema in `src/config/env.ts` (fail-fast validate), typed config namespaces; bootstrap reads only validated config
- [x] 2.3 [BE] Common layer: global exception filter (stable error body), request logging interceptor, global ValidationPipe wiring in `main.ts`, `/v1` prefix with `/health` excluded
- [x] 2.4 [BE] Health module: `GET /health` (`status/uptime/timestamp`), Swagger at `/docs` + `/docs-json` with ApiTags/ApiOperation coverage
- [x] 2.5 [BE] Tests: unit spec for health service + env schema; e2e (supertest): health 200, unknown route 404 standard body, validation 400 on a demo validated route

## 3. Verification (repo root)

- [x] 3.1 [infra] `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build` green from the root; README stub (English) at repo root
