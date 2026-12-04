import type { NextPage } from 'next';

import { CarrierSearchContainer } from '@/modules/CarrierSearch';
import { HomeContainer } from '@/modules/Home';

const HomePage: NextPage = () => (
  <>
    <HomeContainer />
    <CarrierSearchContainer />
  </>
);

export default HomePage;
