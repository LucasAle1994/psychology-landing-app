// Información de la psicóloga
export const PSYCHOLOGIST = {
  name: 'Lic. Ana Luz Querencio',
  title: 'Atención psicológica presencial y online',
  specialties: [
    'Terapia Cognitivo Conductual',
    'Terapia Individual',
    'Terapia de Pareja',
    'Terapia Familiar',
  ],
  bio1: `Soy Licenciada en Psicología y mi trabajo se orienta desde el enfoque cognitivo-conductual. Acompaño a personas que buscan comprender la relación entre sus pensamientos, emociones y conductas, y desarrollar herramientas para afrontar situaciones de la vida cotidiana.`,
  bio2: `Ofrezco atención psicológica presencial en Libertador San Martín, Entre Ríos, y modalidad online. Busco brindar un espacio de escucha y respeto, adaptado a las necesidades y al momento de cada persona.`,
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
    id: 'psicodiagnostico',
    title: 'Psicodiagnóstico',
    description:
      'Proceso de evaluación donde se utilizan entrevistas clínicas y herramientas específicas de evaluación para orientar diagnósticos, tratamientos o intervenciones adecuadas.',
    image: '/assets/istockphoto-1363659665-612x612.jpg',
  },
];

// Testimonios compartidos por pacientes.
export const TESTIMONIALS = [
  {
    id: 1,
    author: 'Carla M.',
    location: 'Paraná, Entre Ríos',
    text: 'Queremos agradecer a todo el equipo interdisciplinario de Psicomunidad y especialmente a Ana Luz por el acompañamiento tan amoroso y profesional que le brindan a nuestra hija. Siempre vuelve contenta, entusiasmada, contándonos todo lo que hizo y lo que pintó en cada encuentro. Verla así nos llena el corazón y nos da muchísima tranquilidad. Como padres, también nos sentimos escuchados y acompañados por parte de Ana Luz, y eso es fundamental para nosotros. Saber que hay contención, sensibilidad y compromiso en cada paso de su proceso nos da una enorme paz, más aún al ver los resultados y como ella disfruta cada espacio. Gracias por cuidar, respetar y potenciar a nuestra hija con tanto amor y dedicación.',
  },
  {
    id: 2,
    author: 'Javier P.',
    location: 'Concordia, Entre Ríos',
    text: 'Gracias Ana. Sin dudas, una de las mejores cosas del 2025 fue encontrar este espacio',
  },
  {
    id: 3,
    author: 'Mariana L.',
    location: 'Gualeguaychú, Entre Ríos',
    text: 'Graciaaas Anaaa por todoooo! Sos lo mas! El próximo años vamos a seguir construyendo 🫶🏼',
  },
  {
    id: 4,
    author: 'Diego R.',
    location: 'Villaguay, Entre Ríos',
    text: 'Profesional altamente calificada. Me ayudó a entender patrones de comportamiento que me limitaban. Los resultados fueron evidentes en poco tiempo.',
  },
  {
    id: 5,
    author: 'Sofía G.',
    location: 'Colón, Entre Ríos',
    text: 'Estoy muy agradecida. A través de las sesiones terapéuticas logré trabajar mi autoestima y hoy me siento mucho mejor conmigo misma.',
  },
];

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
      'Inseguridad, autocrítica o dificultad para reconocer el propio valor y construir una relación más amable con uno mismo.',
  },
  {
    id: 2,
    title: 'Duelos y pérdidas',
    description:
      'Acompañamiento para transitar la pérdida de un ser querido o adaptarse a cambios significativos en la vida.',
  },
  {
    id: 3,
    title: 'Depresión',
    description:
      'Espacio para abordar la tristeza, el desánimo o la pérdida de interés que pueden afectar la vida cotidiana.',
  },
  {
    id: 4,
    title: 'Ansiedad y estrés',
    description:
      'Preocupaciones, tensión o miedo que generan malestar y pueden interferir en las actividades cotidianas.',
  },
  {
    id: 5,
    title: 'Habilidades sociales',
    description:
      'Dificultades para expresar emociones, escuchar, comunicarse o resolver conflictos en los vínculos.',
  },
  {
    id: 6,
    title: 'Dificultades en las relaciones',
    description:
      'Conflictos recurrentes o dificultades de comunicación que afectan las relaciones personales.',
  },
  {
    id: 7,
    title: 'Regulación emocional',
    description: 'Reconocer y gestionar las emociones para responder de forma más consciente ante distintas situaciones.',
  },
  {
    id: 8,
    title: 'Perfeccionismo y autoexigencia',
    description: 'Exigencia elevada y expectativas difíciles de sostener que pueden generar frustración, ansiedad o estrés.',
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
