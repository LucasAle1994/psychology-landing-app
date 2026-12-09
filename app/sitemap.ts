import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  // La aplicación publica una sola página indexable; las secciones con #fragment
  // pertenecen a la misma URL y no deben listarse como páginas independientes.
  return [
    {
      url: SITE_URL,
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
