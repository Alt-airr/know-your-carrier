# carrier-lookup-ui — delta

## ADDED Requirements

### Requirement: Carrier search entry

The index page SHALL offer a labelled search field accepting an MC or DOT number and
navigate to that carrier's profile route on submit.

#### Scenario: Valid identifier submitted

- **WHEN** a user submits `MC-123456`
- **THEN** the application navigates to `/carrier/MC-123456` without a full page reload

#### Scenario: Blank or malformed input

- **WHEN** a user submits empty, whitespace-only, or non-numeric input
- **THEN** the form shows a translated validation message, stays on the page, and issues
  no request

### Requirement: Carrier profile page

The route `/carrier/[identifier]` SHALL fetch and render the carrier's public record
through the shared HTTP client and the typed store.

#### Scenario: Profile loads

- **WHEN** the route mounts with an identifier
- **THEN** the profile fetch is dispatched once, a loading indicator is shown while it
  is in flight, and the record replaces it on success

#### Scenario: Record renders as grouped facts

- **WHEN** a carrier record is in the store
- **THEN** the page shows legal name, identifiers, operating status, authority,
  insurance, fleet size, crash and inspection counts, physical address, and the upstream
  retrieval date

#### Scenario: Missing values are shown as unavailable

- **WHEN** a field is absent from the record
- **THEN** the page renders a translated placeholder instead of an empty gap

### Requirement: Failure states are explicit

Every lookup outcome SHALL have a translated presentation; no raw error text or status
code reaches the user.

#### Scenario: Carrier not found

- **WHEN** the API answers `404`
- **THEN** the page shows a not-found message naming the identifier and offers a way
  back to search

#### Scenario: Service failure

- **WHEN** the API answers `5xx` or the request fails
- **THEN** the page shows a translated service-unavailable message and a retry action

### Requirement: Report disclaimer

Every carrier profile SHALL carry the product's standing disclaimer.

#### Scenario: Disclaimer present

- **WHEN** a profile renders
- **THEN** it states that the data comes as-is from FMCSA and is not legal or vetting
  advice
