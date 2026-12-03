import type { AppProps } from 'next/app';
import Head from 'next/head';
import { Provider } from 'react-redux';

import { store } from '@/store';

import { GlobalStyle } from '../styles/globalStyles';

const App = ({ Component, pageProps }: AppProps) => (
  <Provider store={store}>
    <Head>
      <title>Know Your Carrier</title>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
    </Head>
    <GlobalStyle />
    <Component {...pageProps} />
  </Provider>
);

export default App;
