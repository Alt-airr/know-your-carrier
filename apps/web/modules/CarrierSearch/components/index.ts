import dynamic from 'next/dynamic';

export const SearchForm = dynamic(() => import('./SearchForm/SearchForm'));
