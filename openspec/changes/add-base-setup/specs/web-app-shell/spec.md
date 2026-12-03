# web-app-shell — delta

## ADDED Requirements

### Requirement: Application shell boots and renders

The web application SHALL be a Next.js (Pages Router) TypeScript-strict application that
builds, starts, and renders an index page composed of a container, with styled-components
styles delivered during SSR (no flash of unstyled content).

#### Scenario: Index page renders

- **WHEN** a user opens `/`
- **THEN** the page renders the app title and a status area driven by the store, with
  server-rendered styled-components styles present in the initial HTML

### Requirement: Typed global store

The application SHALL expose a single Redux Toolkit store with typed `useAppDispatch` /
`useAppState` hooks; every async slice SHALL carry `isLoading` and `error` fields.

#### Scenario: Store wired into the app

- **WHEN** any page renders
- **THEN** components access state exclusively through the typed hooks and the demo
  `app` slice exposes `isLoading` and `error` via memoised selectors

### Requirement: Shared HTTP client

All network access SHALL go through a single shared HTTP client that resolves the API
base URL from configuration, serialises JSON, and converts non-2xx responses into typed
errors; no feature code calls `fetch` directly.

#### Scenario: Non-2xx response becomes a typed error

- **WHEN** the client receives a non-2xx response
- **THEN** it throws an `HttpError` carrying `status` and the parsed error body

### Requirement: Theme tokens and accessors

All colours and typography SHALL resolve through theme accessors (`pickThemeColor`,
`pickThemeFontStyles`) backed by a token map; no raw colour or font-size literals in
component styles.

#### Scenario: Styled component uses tokens

- **WHEN** a styled component needs a colour or font style
- **THEN** it references `pickThemeColor('KEY')` / `pickThemeFontStyles(...)` and the
  key exists in `shared/theme/tokens.ts`

### Requirement: i18n dictionary

Every user-facing string SHALL come from a translation key via `useTranslation`
(namespace dictionaries under `public/locales/en`); hardcoded UI strings are a defect.

#### Scenario: Missing key is visible

- **WHEN** a component requests a key absent from the namespace
- **THEN** the raw key is rendered, making the omission detectable in review

### Requirement: Shared base components

The shell SHALL provide `Button`, `Spinner`, and `EmptyState` shared components (pure,
props-only) exported through the shared barrel with `dynamic()`.

#### Scenario: Spinner accessibility

- **WHEN** `Spinner` renders
- **THEN** it exposes `role="progressbar"` and an accessible label

### Requirement: Frontend test harness

The workspace SHALL run Jest + Testing Library with a container test proving: store
dispatch on mount, loading state rendering, and error state rendering — against a real
store with `preloadedState`.

#### Scenario: Container test suite passes

- **WHEN** `pnpm --filter web test` runs
- **THEN** the index container test passes using a real store and mocked `global.fetch`
