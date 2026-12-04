import { validateEnv } from './env';

describe('validateEnv', () => {
  it('applies defaults when optional variables are absent', () => {
    const env = validateEnv({});

    expect(env.PORT).toBe(4000);
    expect(env.NODE_ENV).toBe('development');
    expect(env.CORS_ORIGINS).toEqual(['http://localhost:3000']);
  });

  it('parses CORS_ORIGINS into a trimmed list', () => {
    const env = validateEnv({ CORS_ORIGINS: 'https://a.example, https://b.example' });

    expect(env.CORS_ORIGINS).toEqual(['https://a.example', 'https://b.example']);
  });

  it('rejects an invalid PORT naming the variable', () => {
    expect(() => validateEnv({ PORT: 'abc' })).toThrow(/PORT/);
  });

  it('rejects an unknown NODE_ENV', () => {
    expect(() => validateEnv({ NODE_ENV: 'staging' })).toThrow(/NODE_ENV/);
  });

  it('allows a missing FMCSA webkey outside production', () => {
    const env = validateEnv({ NODE_ENV: 'development' });

    expect(env.FMCSA_WEB_KEY).toBe('');
    expect(env.FMCSA_BASE_URL).toMatch(/^https:\/\//);
  });

  it('requires an FMCSA webkey in production', () => {
    expect(() => validateEnv({ NODE_ENV: 'production' })).toThrow(/FMCSA_WEB_KEY/);
  });

  it('rejects an FMCSA base URL that is not a URL', () => {
    expect(() => validateEnv({ FMCSA_BASE_URL: 'mobile.fmcsa.dot.gov' })).toThrow(/FMCSA_BASE_URL/);
  });
});
