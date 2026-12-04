import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';

import { makeStore } from '@/store';

import CarrierSearchContainer from './CarrierSearchContainer';

const mockPush = jest.fn();

jest.mock('next/router', () => ({
  useRouter: () => ({ push: mockPush }),
}));

const renderContainer = (store: ReturnType<typeof makeStore>) =>
  render(
    <Provider store={store}>
      <CarrierSearchContainer />
    </Provider>,
  );

const submit = async () => {
  fireEvent.click(await screen.findByRole('button', { name: 'Check carrier' }));
};

beforeEach(() => {
  mockPush.mockClear();
});

describe('CarrierSearchContainer', () => {
  it('writes what the user types into the store', async () => {
    const store = makeStore();

    renderContainer(store);
    fireEvent.change(await screen.findByLabelText('Carrier number'), {
      target: { value: 'MC-123456' },
    });

    expect(store.getState().carrierSearch.identifier).toBe('MC-123456');
  });

  it('navigates to the profile route on a valid number', async () => {
    const store = makeStore({ carrierSearch: { identifier: ' MC-123456 ', errorKey: null } });

    renderContainer(store);
    await submit();

    expect(mockPush).toHaveBeenCalledWith('/carrier/MC-123456');
  });

  it('asks for a number instead of navigating when the field is empty', async () => {
    const store = makeStore({ carrierSearch: { identifier: '   ', errorKey: null } });

    renderContainer(store);
    await submit();

    expect(await screen.findByRole('alert')).toHaveTextContent('Enter an MC or DOT number');
    expect(mockPush).not.toHaveBeenCalled();
  });

  it('explains the expected format instead of navigating on nonsense', async () => {
    const store = makeStore({ carrierSearch: { identifier: 'swift haul', errorKey: null } });

    renderContainer(store);
    await submit();

    expect(await screen.findByRole('alert')).toHaveTextContent(/does not look like/);
    expect(mockPush).not.toHaveBeenCalled();
  });

  it('shows a stored error without re-submitting', async () => {
    const store = makeStore({
      carrierSearch: { identifier: 'abc', errorKey: 'search.errorFormat' },
    });

    renderContainer(store);

    expect(await screen.findByRole('alert')).toBeInTheDocument();
  });
});
