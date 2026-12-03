/** The only place the frontend reads public environment configuration. */
export const ENV = {
  API_URL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000',
} as const;
