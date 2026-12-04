# carrier-lookup-api — delta

## ADDED Requirements

### Requirement: Carrier profile endpoint

The API SHALL expose `GET /v1/carriers/{identifier}` returning the normalised public
FMCSA record for one carrier, documented in OpenAPI with its response and every error
outcome.

#### Scenario: Known carrier

- **WHEN** a client requests an identifier that resolves upstream
- **THEN** the API answers `200` with the carrier's identity, authority, insurance,
  fleet, safety, address, and the upstream retrieval date

#### Scenario: Identifier accepted in any common form

- **WHEN** the path parameter is `MC-123456`, `mc123456`, `USDOT 1234567`, or bare
  digits
- **THEN** the API resolves it to the same carrier as its canonical form

### Requirement: Malformed identifiers are rejected before the upstream

The API SHALL validate the identifier and answer `400` without contacting FMCSA when it
cannot denote a carrier.

#### Scenario: Unparsable identifier

- **WHEN** the path parameter is blank, non-numeric, or out of range
- **THEN** the API answers `400` in the standard error body, naming the expected forms

### Requirement: Upstream failures map to deliberate outcomes

Failures of the FMCSA service SHALL never surface as an unhandled `500`.

#### Scenario: Carrier not found upstream

- **WHEN** FMCSA has no carrier for the identifier
- **THEN** the API answers `404` in the standard error body

#### Scenario: Credentials rejected or payload unusable

- **WHEN** FMCSA rejects the configured webkey, or answers with a payload that fails
  validation
- **THEN** the API answers `502`, and the response body carries no upstream internals

#### Scenario: Upstream unreachable

- **WHEN** FMCSA is unreachable, times out, or returns a server error
- **THEN** the API answers `503`

### Requirement: Lookup requires configured credentials

The API SHALL treat a missing FMCSA webkey as an operational condition, not a crash.

#### Scenario: Key absent in development

- **WHEN** the service starts without `FMCSA_WEB_KEY` outside production
- **THEN** the application boots, and a lookup answers `503` stating that the FMCSA
  credential is not configured

#### Scenario: Key absent in production

- **WHEN** the application starts in production without `FMCSA_WEB_KEY`
- **THEN** it refuses to boot, consistent with the shell's fail-fast configuration rule
