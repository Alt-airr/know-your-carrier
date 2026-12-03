import dynamic from 'next/dynamic';

export const HomeView = dynamic(() => import('./HomeView/HomeView'));
