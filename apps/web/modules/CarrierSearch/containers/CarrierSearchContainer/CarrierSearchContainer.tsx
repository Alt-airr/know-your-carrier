import { useRouter } from 'next/router';
import { useCallback } from 'react';
import type { FC } from 'react';

import { useAppDispatch, useAppState } from '@/store';

import { useTranslation } from '@/hooks';
import { buildCarrierProfileRoute } from '@/config/routes';
import { isCarrierIdentifier } from '@/utils';

import { SearchForm } from '../../components';
import {
  identifierChanged,
  searchRejected,
  selectSearchErrorKey,
  selectSearchIdentifier,
} from '../../feature';

const CarrierSearchContainer: FC = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { t } = useTranslation('common');

  const identifier = useAppState(selectSearchIdentifier);
  const errorKey = useAppState(selectSearchErrorKey);

  const handleChange = useCallback(
    (value: string) => {
      dispatch(identifierChanged(value));
    },
    [dispatch],
  );

  const handleSubmit = useCallback(() => {
    const trimmed = identifier.trim();

    if (trimmed.length === 0) {
      dispatch(searchRejected('search.errorRequired'));

      return;
    }

    if (!isCarrierIdentifier(trimmed)) {
      dispatch(searchRejected('search.errorFormat'));

      return;
    }

    void router.push(buildCarrierProfileRoute(trimmed));
  }, [dispatch, identifier, router]);

  return (
    <SearchForm
      value={identifier}
      error={errorKey === null ? null : t(errorKey)}
      onChange={handleChange}
      onSubmit={handleSubmit}
    />
  );
};

export default CarrierSearchContainer;
