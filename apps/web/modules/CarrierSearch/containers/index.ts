import dynamic from 'next/dynamic';

export const CarrierSearchContainer = dynamic(
  () => import('./CarrierSearchContainer/CarrierSearchContainer'),
  { ssr: false },
);
