import { FmcsaClient } from './client';
import type { IFmcsaResponseLike, TFetchLike } from './client';
import {
  FmcsaAuthError,
  FmcsaIdentifierError,
  FmcsaNotFoundError,
  FmcsaResponseError,
  FmcsaUnavailableError,
} from './errors';

const BASE_URL = 'https://fmcsa.test/qc/services';

const CARRIER = { dotNumber: '1234567', legalName: 'SWIFT HAUL LLC' };

const respondWith = (payload: unknown, status = 200): IFmcsaResponseLike => ({
  ok: status >= 200 && status < 300,
  status,
  json: () => Promise.resolve(payload),
});

const createClient = (fetchFn: TFetchLike) =>
  new FmcsaClient({ webKey: 'test-key', baseUrl: BASE_URL, fetchFn });

describe('FmcsaClient', () => {
  it('looks a DOT number up on the carrier endpoint with the webkey attached', async () => {
    const fetchFn = jest
      .fn()
      .mockResolvedValue(
        respondWith({ content: { carrier: CARRIER }, retrievalDate: '2026-12-01' }),
      );

    const carrier = await createClient(fetchFn).getCarrierByDotNumber('1234567');

    expect(fetchFn).toHaveBeenCalledWith(
      `${BASE_URL}/carriers/1234567?webKey=test-key`,
      expect.objectContaining({ signal: expect.anything() }),
    );
    expect(carrier.legalName).toBe('SWIFT HAUL LLC');
    expect(carrier.retrievedAt).toBe('2026-12-01');
  });

  it('looks a docket number up on the docket endpoint and remembers it', async () => {
    const fetchFn = jest.fn().mockResolvedValue(respondWith({ content: [{ carrier: CARRIER }] }));

    const carrier = await createClient(fetchFn).getCarrierByDocketNumber('123456');

    expect(fetchFn.mock.calls[0]?.[0]).toBe(
      `${BASE_URL}/carriers/docket-number/123456?webKey=test-key`,
    );
    expect(carrier.docketNumber).toBe('123456');
  });

  it('routes a typed identifier to the matching endpoint', async () => {
    const fetchFn = jest.fn().mockResolvedValue(respondWith({ content: { carrier: CARRIER } }));
    const client = createClient(fetchFn);

    await client.getCarrier('MC-123456');
    await client.getCarrier('1234567');

    expect(fetchFn.mock.calls[0]?.[0]).toContain('/carriers/docket-number/123456');
    expect(fetchFn.mock.calls[1]?.[0]).toContain('/carriers/1234567');
  });

  it('rejects an unusable identifier before touching the network', async () => {
    const fetchFn = jest.fn();

    await expect(createClient(fetchFn).getCarrier('nonsense')).rejects.toThrow(
      FmcsaIdentifierError,
    );
    expect(fetchFn).not.toHaveBeenCalled();
  });

  it.each([
    ['an empty content field', { content: null }],
    ['an empty list', { content: [] }],
  ])('reports %s as not found', async (_label, payload) => {
    const fetchFn = jest.fn().mockResolvedValue(respondWith(payload));

    await expect(createClient(fetchFn).getCarrierByDotNumber('1234567')).rejects.toThrow(
      FmcsaNotFoundError,
    );
  });

  it('refuses to choose between carriers sharing a docket number', async () => {
    const fetchFn = jest.fn().mockResolvedValue(
      respondWith({
        content: [{ carrier: CARRIER }, { carrier: { ...CARRIER, dotNumber: '7654321' } }],
      }),
    );

    await expect(createClient(fetchFn).getCarrierByDocketNumber('123456')).rejects.toThrow(
      /matches 2 carriers/,
    );
  });

  it.each([
    [401, FmcsaAuthError],
    [403, FmcsaAuthError],
    [404, FmcsaNotFoundError],
    [500, FmcsaUnavailableError],
    [503, FmcsaUnavailableError],
    [400, FmcsaResponseError],
  ])('maps upstream %i onto a typed error', async (status, expected) => {
    const fetchFn = jest.fn().mockResolvedValue(respondWith(null, status));

    await expect(createClient(fetchFn).getCarrierByDotNumber('1234567')).rejects.toThrow(expected);
  });

  it('treats a transport failure as unavailability and keeps the cause', async () => {
    const cause = new Error('ECONNRESET');
    const fetchFn = jest.fn().mockRejectedValue(cause);

    const error = await createClient(fetchFn)
      .getCarrierByDotNumber('1234567')
      .catch((reason: unknown) => reason);

    expect(error).toBeInstanceOf(FmcsaUnavailableError);
    expect((error as FmcsaUnavailableError).cause).toBe(cause);
  });

  it('treats an unreadable body as a response error', async () => {
    const fetchFn = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.reject(new Error('Unexpected token <')),
    });

    await expect(createClient(fetchFn).getCarrierByDotNumber('1234567')).rejects.toThrow(
      FmcsaResponseError,
    );
  });

  it('treats a renamed upstream field as a response error rather than a partial record', async () => {
    const fetchFn = jest
      .fn()
      .mockResolvedValue(respondWith({ content: { carrier: { dotNumber: '1234567' } } }));

    await expect(createClient(fetchFn).getCarrierByDotNumber('1234567')).rejects.toThrow(
      FmcsaResponseError,
    );
  });
});
