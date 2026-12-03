import common from '../public/locales/en/common.json';

/**
 * Hand-rolled dictionary: one locale, zero runtime deps. The call shape matches
 * useTranslation(namespace) so a library can replace it without touching call sites.
 */
const DICTIONARIES: Record<string, Record<string, string>> = {
  common,
};

export const translate = (
  namespace: string,
  key: string,
  params?: Record<string, string | number>,
): string => {
  const template = DICTIONARIES[namespace]?.[key];

  if (template === undefined) {
    // A missing key renders as the key itself — visible in review, never a crash.
    return key;
  }

  if (!params) {
    return template;
  }

  return Object.entries(params).reduce(
    (text, [name, value]) => text.replaceAll(`{{${name}}}`, String(value)),
    template,
  );
};
