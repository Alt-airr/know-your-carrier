/**
 * A first guard only — the API decides what a carrier number really is. Keeping the
 * rules close to the regulator's (8 digits for DOT, 7 for a docket) spares the user a
 * round trip for input that cannot possibly match.
 */
const DOT_PATTERN = /^(?:(?:US)?DOT[\s-]*)?\d{1,8}$/i;

const DOCKET_PATTERN = /^MC[\s-]*\d{1,7}$/i;

export const isCarrierIdentifier = (value: string): boolean => {
  const trimmed = value.trim();

  return DOT_PATTERN.test(trimmed) || DOCKET_PATTERN.test(trimmed);
};
