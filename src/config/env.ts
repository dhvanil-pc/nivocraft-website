/**
 * Environment resolution. Dependency-free so next.config.ts can import it.
 * All indexing decisions flow from `siteEnv.allowIndexing`.
 */
export type SiteEnvironment = 'development' | 'preview' | 'production';

const SITE_ENVIRONMENTS: readonly SiteEnvironment[] = ['development', 'preview', 'production'];
const DEFAULT_SITE_URL = 'http://localhost:3000';

function isSiteEnvironment(value: string | undefined): value is SiteEnvironment {
  return SITE_ENVIRONMENTS.includes(value as SiteEnvironment);
}

function resolveEnvironment(): SiteEnvironment {
  const explicit = process.env.NEXT_PUBLIC_SITE_ENV;
  if (isSiteEnvironment(explicit)) return explicit;

  const vercel = process.env.VERCEL_ENV;
  if (vercel === 'production' || vercel === 'preview') return vercel;

  return 'development';
}

function resolveSiteUrl(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return undefined;
  return raw.replace(/\/+$/, '');
}

const environment = resolveEnvironment();
const configuredUrl = resolveSiteUrl();

export const siteEnv = {
  environment,
  url: configuredUrl ?? DEFAULT_SITE_URL,
  /** Index only real production builds with a known public origin. */
  allowIndexing: environment === 'production' && configuredUrl !== undefined,
  designPreviewsEnabled:
    environment !== 'production' && process.env.ENABLE_DESIGN_PREVIEWS !== 'false',
} as const;
