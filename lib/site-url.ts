const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const vercelProductionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
const vercelProductionUrl = vercelProductionHost
  ? vercelProductionHost.startsWith('http')
    ? vercelProductionHost
    : `https://${vercelProductionHost}`
  : undefined;

// El fallback utiliza el dominio principal del proyecto de Vercel.
// En Vercel se prefiere siempre la URL de producción detectada por la plataforma.
const fallbackSiteUrl = vercelProductionUrl || 'https://analuzquerenciopsicologa.vercel.app';

let resolvedSiteUrl = fallbackSiteUrl;
if (configuredSiteUrl) {
  const isLocalhostInProduction =
    process.env.NODE_ENV === 'production' &&
    configuredSiteUrl.includes('localhost');

  if (!isLocalhostInProduction) {
    resolvedSiteUrl = configuredSiteUrl;
  }
}

const parsedSiteUrl = new URL(resolvedSiteUrl);

if (process.env.NODE_ENV === 'production' && parsedSiteUrl.protocol !== 'https:') {
  throw new Error('NEXT_PUBLIC_SITE_URL debe utilizar HTTPS en producción.');
}

export const SITE_URL = parsedSiteUrl.origin;
export const SITE_NAME =
  process.env.NEXT_PUBLIC_SITE_NAME?.trim() ||
  'Lic. Ana Luz Querencio | Psicóloga en Libertador San Martín, Entre Ríos';
