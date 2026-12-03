import dynamic from 'next/dynamic';

export const Button = dynamic(() => import('./Button/Button'));
export const Spinner = dynamic(() => import('./Spinner/Spinner'));
export const EmptyState = dynamic(() => import('./EmptyState/EmptyState'));
