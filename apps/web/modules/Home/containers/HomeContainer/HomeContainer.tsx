import type { FC } from 'react';
import { useEffect } from 'react';

import { useAppDispatch, useAppState } from '@/store';

import { Spinner } from '@/components';

import { useTranslation } from '@/hooks';

import { HomeView } from '../../components';
import { fetchHealth, selectHealth, selectHomeIsLoading } from '../../feature';

const HomeContainer: FC = () => {
  const dispatch = useAppDispatch();
  const { t } = useTranslation('common');

  const health = useAppState(selectHealth);
  const isLoading = useAppState(selectHomeIsLoading);

  useEffect(() => {
    dispatch(fetchHealth());
  }, [dispatch]);

  if (isLoading && !health) {
    return <Spinner text={t('state.loading')} />;
  }

  return <HomeView health={health} />;
};

export default HomeContainer;
