import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';

import { makeStore } from '@/store';

import HomeContainer from './HomeContainer';

const mockFetch = (implementation: () => Promise<unknown>) => {
  global.fetch = jest.fn().mockImplementation(implementation) as unknown as typeof fetch;
};

const renderContainer = (store: ReturnType<typeof makeStore>) =>
  render(
    <Provider store={store}>
      <HomeContainer />
    </Provider>,
  );

beforeEach(() => {
  mockFetch(() =>
    Promise.resolve({
      ok: true,
      status: 200,
      json: async () => ({ status: 'ok', uptime: 1, timestamp: '2026-12-03T00:00:00.000Z' }),
    }),
  );
});

describe('HomeContainer', () => {
  it('dispatches the health fetch on mount', () => {
    const store = makeStore();

    renderContainer(store);

    expect(store.getState().home.status).toBe('loading');
  });

  it('shows the loader while fetching', async () => {
    mockFetch(() => new Promise(() => undefined));
    const store = makeStore();

    renderContainer(store);

    expect(await screen.findByRole('progressbar')).toBeInTheDocument();
  });

  it('renders the API status once loaded', async () => {
    const store = makeStore({
      home: {
        health: { status: 'ok', uptime: 1, timestamp: '2026-12-03T00:00:00.000Z' },
        status: 'succeeded',
        isLoading: false,
        error: null,
      },
    });

    renderContainer(store);

    expect(await screen.findByText('API status: ok')).toBeInTheDocument();
  });

  it('renders the offline message on failure', async () => {
    mockFetch(() => Promise.reject(new Error('network')));
    const store = makeStore({
      home: { health: null, status: 'failed', isLoading: false, error: 'network' },
    });

    renderContainer(store);

    expect(await screen.findByText('API is not reachable')).toBeInTheDocument();
  });
});
