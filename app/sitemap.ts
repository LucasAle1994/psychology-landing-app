import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  // La aplicación publica una sola página indexable; las secciones con #fragment
  // pertenecen a la misma URL y no deben listarse como páginas independientes.
  return [
    {
      url: SITE_URL,
      changeFrequency: 'monthly',
      priority: 1,
      images: [
        `${SITE_URL}/assets/ana-ig-2.png`,
        `${SITE_URL}/assets/3029e64c-b847-4db6-be1d-dbc3e663bb56.png`,
        `${SITE_URL}/assets/terapia_individual.avif`,
        `${SITE_URL}/assets/personajes-hombre-mujer-hablan-psicologo-sesion-terapia-familiar_633368-19.avif`,
        `${SITE_URL}/assets/istockphoto-1363659665-612x612.jpg`,
      ],
    },
  ];
}
