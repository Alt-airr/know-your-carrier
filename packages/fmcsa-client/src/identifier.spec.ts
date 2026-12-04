import { FmcsaIdentifierError } from './errors';
import { formatCarrierIdentifier, parseCarrierIdentifier } from './identifier';

describe('parseCarrierIdentifier', () => {
  it.each(['mc-123456', 'MC 123456', 'MC123456', '  mc-123456  '])(
    'reads %p as docket 123456',
    (input) => {
      expect(parseCarrierIdentifier(input)).toEqual({ type: 'MC', value: '123456' });
    },
  );

  it.each(['1234567', 'DOT 1234567', 'usdot-1234567', 'USDOT1234567'])(
    'reads %s as DOT 1234567',
    (input) => {
      expect(parseCarrierIdentifier(input)).toEqual({ type: 'DOT', value: '1234567' });
    },
  );

  it('drops leading zeros', () => {
    expect(parseCarrierIdentifier('MC000123456')).toEqual({ type: 'MC', value: '123456' });
  });

  it.each(['', '   ', 'abc', 'MC', '12a34', 'MX-123456'])('rejects %p', (input) => {
    expect(() => parseCarrierIdentifier(input)).toThrow(FmcsaIdentifierError);
  });

  it('rejects zero', () => {
    expect(() => parseCarrierIdentifier('0')).toThrow(/cannot be zero/);
  });

  it('rejects a DOT number longer than eight digits', () => {
    expect(() => parseCarrierIdentifier('123456789')).toThrow(/at most 8 digits/);
  });

  it('rejects a docket number longer than seven digits', () => {
    expect(() => parseCarrierIdentifier('MC-12345678')).toThrow(/at most 7 digits/);
  });
});

describe('formatCarrierIdentifier', () => {
  it('prefixes docket numbers and leaves DOT numbers bare', () => {
    expect(formatCarrierIdentifier({ type: 'MC', value: '123456' })).toBe('MC-123456');
    expect(formatCarrierIdentifier({ type: 'DOT', value: '1234567' })).toBe('1234567');
  });
});
