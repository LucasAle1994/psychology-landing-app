// Información de la psicóloga
export const PSYCHOLOGIST = {
  name: 'Lic. Ana Luz Querencio',
  title: 'Psicóloga Clínica | Terapia presencial y online',
  specialties: [
    'Terapia Cognitivo Conductual',
    'Terapia Individual',
    'Terapia de Pareja',
    'Terapia Familiar',
  ],
  bio1: `Soy Licenciada en Psicología, con un enfoque en la comprensión y el abordaje de los pensamientos, las conductas y las emociones que influyen en la vida cotidiana, con el objetivo de promover mayor bienestar y equilibrio emocional.`,
  bio2: `Ofrezco un espacio seguro donde puedas hablar con libertad, comprender lo que te está pasando y encontrar herramientas para sentirte mejor.`,
  location: 'Libertador San Martín, Entre Ríos, Argentina',
  phone: process.env.NEXT_PUBLIC_WHATSAPP_PHONE || '5493794980495',
  email: 'lic.analuzquerencio@gmail.com',
};

// Servicios ofrecidos
export const SERVICES = [
  {
    id: 'individual',
    title: 'Terapia individual',
    description:
      'Espacio seguro para adultos, adolescentes y niños que buscan comprensión y cambio personal.',
    image: '/assets/terapia_individual.avif',
  },
  {
    id: 'pareja',
    title: 'Terapia de pareja',
    description:
      'Espacio de acompañamiento para parejas que buscan mejorar la comunicación, resolver conflictos o atravesar momentos de crisis dentro de la relación.',
    image:
      '/assets/personajes-hombre-mujer-hablan-psicologo-sesion-terapia-familiar_633368-19.avif',
  },
  {
    id: 'psicodagnostico',
    title: 'Psicodiagnóstico',
    description:
      'Proceso de evaluación donde se utilizan entrevistas clínicas y herramientas específicas de evaluación para orientar diagnósticos, tratamientos o intervenciones adecuadas.',
    image: '/assets/istockphoto-1363659665-612x612.jpg',
  },
];

// Los testimonios permanecen deshabilitados hasta contar con opiniones auténticas
// y autorización expresa para publicarlas. El componente visual se oculta si no hay datos.
type PublicTestimonial = {
  id: number;
  author: string;
  location: string;
  text: string;
};

export const TESTIMONIALS: PublicTestimonial[] = [];

// Temas de búsqueda de referencia. No se publican como meta keywords:
 // Google no utiliza esa metaetiqueta para determinar el posicionamiento.
export const SEO_KEYWORDS = [
  'psicóloga en Libertador San Martín',
  'psicóloga en Entre Ríos',
  'terapia psicológica presencial',
  'psicóloga online Argentina',
  'terapia cognitivo conductual',
  'terapia de pareja',
  'psicodiagnóstico',
];

// Redes sociales
// Redes sociales
export const SOCIAL_MEDIA = {
  instagram: 'https://www.instagram.com/psi.querencio/',
  tiktok: 'https://www.tiktok.com/@psi.querencio',
  facebook: 'https://www.facebook.com/Querencioanaluz',
};

// Motivos más frecuentes de consulta
export const FREQUENT_REASONS = [
  {
    id: 1,
    title: 'Autoestima y amor propio',
    description:
      'Inseguridad y autocrítica excesiva, lo que dificulta aceptarse y valorarse a uno mismo.',
  },
  {
    id: 2,
    title: 'Duelos y pérdidas',
    description:
      'Dificultad para enfrentar la pérdida de seres queridos o adaptarse a cambios significativos en la vida.',
  },
  {
    id: 3,
    title: 'Depresión',
    description:
      'Tristeza profunda, falta de energía y pérdida de interés en actividades que antes disfrutaban.',
  },
  {
    id: 4,
    title: 'Ansiedad y estrés',
    description:
      'Sentimientos persistentes de preocupación, tensión o miedo que interfieren con la vida diaria.',
  },
  {
    id: 5,
    title: 'Habilidades Sociales',
    description:
      'Capacidades para interactuar con otros de manera efectiva, como escuchar, expresar emociones y resolver conflictos.',
  },
  {
    id: 6,
    title: 'Problemas en relaciones',
    description:
      'Conflictos interpersonales o patrones de comportamiento que dañan las relaciones con los demás.',
  },
  {
    id: 7,
    title: 'Regulacion emocional',
    description: 'Reconocer y gestionar tus emociones para responder de manera mas efectiva a tus vínculos.',
  },
  {
    id: 8,
    title: 'Perfeccionismo y autoexigencia',
    description: 'Expectativas poco realistas hacia uno mismo que generan frustración y estrés.',
  },
];

// Obras sociales y seguros de salud aceptados
export const HEALTH_INSURANCE = [
  'Avalian',
  'OSPJ',
  'Caja Notarial',
  'Sancor Salud',
  'Ciencias Económicas',
  'Swiss Medical',
  'Federada Salud',
  'Unimédica',
  'Galeno',
  'Visitar',
  'IMESA',
  'PAMI (Veteranos de Guerra)',
  'Medifé',
  'OSDE',
];


// URL canónica del sitio. Se prioriza la variable definida en Vercel;
// luego el dominio de producción que Vercel expone automáticamente.
// El fallback coincide con el host que estaba declarado en el sitemap original.
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const vercelProductionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
const vercelProductionUrl = vercelProductionHost
  ? vercelProductionHost.startsWith('http')
    ? vercelProductionHost
    : `https://${vercelProductionHost}`
  : undefined;

const fallbackSiteUrl = vercelProductionUrl || 'https://psico-landing.vercel.app';
const useFallback =
  !configuredSiteUrl ||
  (process.env.NODE_ENV === 'production' && configuredSiteUrl.includes('localhost'));

const parsedSiteUrl = new URL(useFallback ? fallbackSiteUrl : configuredSiteUrl);
if (process.env.NODE_ENV === 'production' && parsedSiteUrl.protocol !== 'https:') {
  throw new Error('NEXT_PUBLIC_SITE_URL debe utilizar HTTPS en producción.');
}

export const SITE_URL = parsedSiteUrl.origin;
export const SITE_NAME =
  process.env.NEXT_PUBLIC_SITE_NAME?.trim() ||
  'Lic. Ana Luz Querencio | Psicóloga en Libertador San Martín, Entre Ríos';
// URLs iniciales (actualizar según el dominio)
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || 'Psicóloga Ana Luz Querencio - Entre Ríos';
