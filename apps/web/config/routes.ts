export const ROUTES = {
  HOME: '/',
  CARRIER_PROFILE: '/carrier/[identifier]',
} as const;

export const buildCarrierProfileRoute = (identifier: string): string =>
  `/carrier/${encodeURIComponent(identifier)}`;
