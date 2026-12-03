import { useCallback } from 'react';

import { translate } from '@/config/i18n';

export const useTranslation = (namespace: string) => {
  const t = useCallback(
    (key: string, params?: Record<string, string | number>) => translate(namespace, key, params),
    [namespace],
  );

  return { t };
};
