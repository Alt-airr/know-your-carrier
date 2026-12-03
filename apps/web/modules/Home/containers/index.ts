import dynamic from 'next/dynamic';

export const HomeContainer = dynamic(() => import('./HomeContainer/HomeContainer'), {
  ssr: false,
});
