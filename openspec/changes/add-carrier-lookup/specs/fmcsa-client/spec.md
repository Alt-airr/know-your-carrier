# fmcsa-client — delta

## ADDED Requirements

### Requirement: Carrier identifier parsing

The library SHALL parse a user-typed carrier identifier into a typed `{ type, value }`
pair, accepting the `MC` / `MC-` / `USDOT` / `DOT` prefixes in any case, with spaces,
hyphens, and leading zeros, and treating a bare number as a DOT number.

#### Scenario: Prefixed docket number

- **WHEN** the input is `mc-123456`, `MC 123456`, or `MC000123456`
- **THEN** parsing yields type `MC` and value `123456`

#### Scenario: Bare number is a DOT number

- **WHEN** the input is `1234567`
- **THEN** parsing yields type `DOT` and value `1234567`

#### Scenario: Unparsable input is rejected

- **WHEN** the input is empty, non-numeric, zero, or longer than the regulator's range
  (8 digits for DOT, 7 for a docket)
- **THEN** parsing fails with a typed identifier error naming the reason, and no network
  request is attempted

### Requirement: Typed carrier lookup

The library SHALL expose a client that resolves an identifier to a normalised carrier
record over the public QCMobile API, authenticating with a caller-supplied webkey.

#### Scenario: Lookup by DOT number

- **WHEN** the client is asked for a DOT number that exists upstream
- **THEN** it requests the carrier endpoint with the webkey and returns a normalised
  record carrying identity, authority, insurance, fleet, safety, and address fields

#### Scenario: Lookup by docket number

- **WHEN** the client is asked for an MC docket number
- **THEN** it queries the docket endpoint and returns the single matching carrier

#### Scenario: Ambiguous docket number

- **WHEN** the docket endpoint returns more than one carrier
- **THEN** the client raises a not-found error stating the ambiguity rather than
  choosing one

### Requirement: Normalised carrier model

The library SHALL convert the upstream census payload into one documented model with
stable names and typed values; no upstream field name or sentinel (`"Y"`, `"N"`, `"A"`,
`"I"`) SHALL appear in the output.

#### Scenario: Flags become booleans and enums

- **WHEN** the upstream record carries `allowedToOperate: "Y"` and
  `commonAuthorityStatus: "A"`
- **THEN** the normalised record exposes `isAllowedToOperate: true` and a common
  authority status of `active`

#### Scenario: Absent fields stay absent

- **WHEN** the upstream record omits optional fields such as `dbaName` or `safetyRating`
- **THEN** the normalised record reports them as `null` rather than throwing or
  inventing a default

### Requirement: Typed upstream failures

Every failure mode of the upstream SHALL surface as a distinct error type, so callers
can map outcomes without inspecting messages or status codes.

#### Scenario: Unknown carrier

- **WHEN** the upstream answers with an empty content envelope
- **THEN** the client raises a not-found error naming the identifier

#### Scenario: Rejected or missing credentials

- **WHEN** the upstream answers `401` or `403`
- **THEN** the client raises an authentication error distinct from unavailability

#### Scenario: Upstream outage or network failure

- **WHEN** the upstream answers `5xx`, times out, or the request throws
- **THEN** the client raises an unavailability error

#### Scenario: Unexpected payload shape

- **WHEN** the upstream answers `200` with a body that fails schema validation
- **THEN** the client raises a response error rather than returning a partial record

### Requirement: No implicit network dependency in tests

The client SHALL accept an injected fetch implementation.

#### Scenario: Unit tests run offline

- **WHEN** the library's own specs execute
- **THEN** they inject a stub and perform no real network request
