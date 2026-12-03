import { z } from 'zod';

/**
 * The single source of environment truth. The app refuses to boot on an invalid
 * environment; nothing outside src/config reads process.env.
 */
export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  CORS_ORIGINS: z
    .string()
    .default('http://localhost:3000')
    .transform((value) => value.split(',').map((origin) => origin.trim())),
});

export type TEnv = z.infer<typeof envSchema>;

export const validateEnv = (raw: Record<string, unknown>): TEnv => {
  const parsed = envSchema.safeParse(raw);

  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('; ');

    throw new Error(`Invalid environment: ${details}`);
  }

  return parsed.data;
};
