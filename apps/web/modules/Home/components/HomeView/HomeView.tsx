import type { FC } from 'react';

import { useTranslation } from '@/hooks';
import type { IGetHealthResponse } from '@/types';

import { StyledPage, StyledStatus, StyledTagline, StyledTitle } from './HomeViewStyle';

export interface IHomeViewProps {
  health: IGetHealthResponse | null;
}

const HomeView: FC<IHomeViewProps> = ({ health }) => {
  const { t } = useTranslation('common');

  return (
    <StyledPage>
      <StyledTitle>{t('app.title')}</StyledTitle>
      <StyledTagline>{t('app.tagline')}</StyledTagline>
      <StyledStatus $isOk={Boolean(health)}>
        {health ? t('home.apiStatus', { status: health.status }) : t('home.apiOffline')}
      </StyledStatus>
    </StyledPage>
  );
};

export default HomeView;
