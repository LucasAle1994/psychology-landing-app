import type { Metadata } from 'next';
import {
  PSYCHOLOGIST,
  SERVICES,
  SOCIAL_MEDIA,
} from './constants';
import { SITE_NAME, SITE_URL } from './site-url';

const META_DESCRIPTION =
  'Atención psicológica presencial en Libertador San Martín, Entre Ríos, y modalidad online. Conocé los servicios de la Lic. Ana Luz Querencio.';

const SOCIAL_IMAGE = '/assets/ana-ig-2.png';
const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

export const generateMetadata = (): Metadata => ({
  metadataBase: new URL(SITE_URL),
  title: 'Lic. Ana Luz Querencio | Psicóloga en Libertador San Martín',
  description: META_DESCRIPTION,
  applicationName: SITE_NAME,
  manifest: '/manifest.json',
  authors: [{ name: PSYCHOLOGIST.name }],
  creator: PSYCHOLOGIST.name,
  publisher: PSYCHOLOGIST.name,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    url: '/',
    title: 'Lic. Ana Luz Querencio | Psicóloga en Libertador San Martín',
    description: META_DESCRIPTION,
    siteName: SITE_NAME,
    locale: 'es_AR',
    images: [
      {
        url: SOCIAL_IMAGE,
        alt: 'Lic. Ana Luz Querencio, psicóloga',
      },
    ],
  },
  verification: GOOGLE_SITE_VERIFICATION
    ? { google: GOOGLE_SITE_VERIFICATION }
    : undefined,
  twitter: {
    card: 'summary_large_image',
    title: 'Lic. Ana Luz Querencio | Psicóloga en Libertador San Martín',
    description: META_DESCRIPTION,
    images: [SOCIAL_IMAGE],
  },
});

export const generateStructuredData = () => {
  const personId = `${SITE_URL}/#professional`;
  const websiteId = `${SITE_URL}/#website`;
  const webpageId = `${SITE_URL}/#webpage`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: 'es-AR',
        publisher: { '@id': personId },
      },
      {
        '@type': 'WebPage',
        '@id': webpageId,
        url: SITE_URL,
        name: 'Lic. Ana Luz Querencio | Psicóloga en Libertador San Martín',
        description: META_DESCRIPTION,
        isPartOf: { '@id': websiteId },
        about: { '@id': personId },
        primaryImageOfPage: `${SITE_URL}${SOCIAL_IMAGE}`,
        inLanguage: 'es-AR',
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: PSYCHOLOGIST.name,
        jobTitle: 'Licenciada en Psicología',
        identifier: {
          '@type': 'PropertyValue',
          propertyID: 'Matrícula profesional - Colegio de Psicólogos de Entre Ríos',
          value: 'MP 2975',
        },
        description: `${PSYCHOLOGIST.bio1} ${PSYCHOLOGIST.bio2}`,
        url: SITE_URL,
        image: `${SITE_URL}${SOCIAL_IMAGE}`,
        email: PSYCHOLOGIST.email,
        telephone: `+${PSYCHOLOGIST.phone}`,
        areaServed: {
          '@type': 'City',
          name: 'Libertador San Martín',
          containedInPlace: {
            '@type': 'AdministrativeArea',
            name: 'Entre Ríos',
          },
        },
        mainEntityOfPage: { '@id': webpageId },
        sameAs: [
          SOCIAL_MEDIA.instagram,
          SOCIAL_MEDIA.facebook,
          SOCIAL_MEDIA.tiktok,
          'https://www.mundopsicologos.com.ar/procard/ana-luz-querencio',
        ],
        knowsAbout: [
          'Terapia cognitivo conductual',
          ...SERVICES.map((service) => service.title),
        ],
      },
      ...SERVICES.map((service) => ({
        '@type': 'Service',
        '@id': `${SITE_URL}/#service-${service.id}`,
        name: service.title,
        serviceType: service.title,
        description: service.description,
        url: SITE_URL,
        inLanguage: 'es-AR',
        provider: { '@id': personId },
        areaServed: {
          '@type': 'City',
          name: 'Libertador San Martín',
          containedInPlace: {
            '@type': 'AdministrativeArea',
            name: 'Entre Ríos',
          },
        },
      })),
    ],
  };
};
