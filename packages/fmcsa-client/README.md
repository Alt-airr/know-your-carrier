# @kyc/fmcsa-client

Typed client for the public [FMCSA QCMobile API](https://mobile.fmcsa.dot.gov/QCDevsite/).
Turns an MC or DOT number — however a human typed it — into one normalised carrier
record, with every upstream failure surfaced as a distinct error type.

Part of [Know Your Carrier](https://github.com/Alt-airr/know-your-carrier).

## Install

```bash
pnpm add @kyc/fmcsa-client
```

Node 20 or newer. A free FMCSA webkey is required; request one at
[developer.fmcsa.dot.gov](https://mobile.fmcsa.dot.gov/QCDevsite/).

## Use

```ts
import { FmcsaClient, FmcsaNotFoundError } from '@kyc/fmcsa-client';

const client = new FmcsaClient({ webKey: process.env.FMCSA_WEB_KEY! });

try {
  const carrier = await client.getCarrier('MC-123456');

  console.log(carrier.legalName, carrier.authority.common, carrier.fleet.powerUnits);
} catch (error) {
  if (error instanceof FmcsaNotFoundError) {
    // FMCSA has no such carrier, or the docket number is ambiguous
  }
}
```

`getCarrier` accepts `MC-123456`, `mc 123456`, `USDOT 1234567`, `000123456`, or bare
digits; a bare number is read as a DOT number. Use `getCarrierByDotNumber` or
`getCarrierByDocketNumber` when the kind is already known.

## Errors

| Error                   | Meaning                                             |
| ----------------------- | --------------------------------------------------- |
| `FmcsaIdentifierError`  | the input cannot denote a carrier; nothing was sent |
| `FmcsaNotFoundError`    | no carrier upstream, or an ambiguous docket number  |
| `FmcsaAuthError`        | the webkey was missing or rejected                  |
| `FmcsaUnavailableError` | FMCSA was unreachable, timed out, or answered `5xx` |
| `FmcsaResponseError`    | a `2xx` answer that is not the documented shape     |

All extend `FmcsaError`, which carries a `code` so callers can branch without parsing
messages.

## Notes

- Values are reported as FMCSA reports them. Insurance amounts stay in thousands of US
  dollars; dates are normalised to `YYYY-MM-DD`; anything absent is `null`, never a
  guess or a default.
- `fetch` can be injected (`fetchFn`) for tests or a custom agent; the default is the
  platform `fetch`.
- This is a read-only view of public data. It is not legal or vetting advice.

## License

Apache-2.0
