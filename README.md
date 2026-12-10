# 🧠 Psicóloga Ana Luz Querencio - Landing Page

Landing page profesional para psicóloga clínica en Entre Ríos, Argentina. Construcción moderna con enfoque en conversión de pacientes y SEO.

## ✨ Características Principales

- **Integración WhatsApp** - Formulario validado + botón flotante
- **Navegación fluida** - Scroll suave entre secciones
- **Diseño Responsive** - Mobile-first, optimizado para todos los dispositivos
- **SEO Profesional** - Meta tags, schema.org JSON-LD, sitemap
- **Formularios validados** - Sanitización y validación de datos
- **Rendimiento** - Optimización de imágenes con `next/image` y fuentes con `next/font`
- **Accesibilidad** - HTML semántico, etiquetas y textos alternativos

## 🛠️ Stack Tecnológico

- **Next.js 14** - Framework React con SSR
- **TypeScript** - Tipado estricto
- **Tailwind CSS** - Estilos utilitarios
- **React Hooks** - State management
- **Google Fonts** - Tipografía Nunito

## 🎨 Secciones

- **Hero** - CTA para solicitar turno
- **Sobre mí** - Presentación profesional
- **Servicios** - Terapia individual, pareja, psicodiagnóstico
- **Testimonios** - Opiniones de pacientes
- **Contacto** - Formulario WhatsApp, teléfono, email
- **Footer** - Links de redes sociales

---

**Desarrollado con ❤️ usando Next.js y Tailwind CSS**

│└── assets/              # Imágenes y activos

├── next.config.js           # Configuración Next.js

├── tsconfig.json            # Configuración TypeScript

├── tailwind.config.ts       # Configuración Tailwind

├── postcss.config.mjs       # Configuración PostCSS

├── .eslintrc.json           # ESLint config

└── .prettierrc               # Prettier config

```

## 🔒 Seguridad

### Headers de Seguridad Configurados
- ✅ X-Content-Type-Options: nosniff
- ✅ X-Frame-Options: DENY (Anti-clickjacking)
- ✅ X-XSS-Protection: 1; mode=block
- ✅ Content-Security-Policy: Configurada
- ✅ Referrer-Policy: strict-origin-when-cross-origin

### Validación de Formulario
- Validación client-side de todos los campos
- Regex para validar emails
- Prevención de inyección básica

### Privacidad de Datos
- ✅ NO se guardan datos en servidor
- ✅ Envío directo a WhatsApp del usuario
- ✅ Cumplimiento RGPD
- ✅ Sin tracking invasivo

## 🔍 SEO

### Implementado
- Metadata centralizada con URL base, canonical, robots y Open Graph.
- Datos estructurados JSON-LD para la profesional y el sitio web.
- `sitemap.xml` y `robots.txt` generados mediante Metadata Routes de Next.js.
- Identidad y enlaces sociales consistentes con los perfiles configurados.
- Sección de testimonios disponible con el contenido proporcionado para el sitio.


### Google Search Console

1. Crear una propiedad de prefijo de URL para el dominio HTTPS definitivo del sitio.
2. Elegir la verificación mediante etiqueta HTML y copiar únicamente el valor de `content` del meta tag `google-site-verification`.
3. Guardar ese valor en `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (en el entorno local o en las variables del proveedor de hosting).
4. Publicar el cambio y completar la verificación desde Search Console.
5. Enviar `https://TU-DOMINIO/sitemap.xml` desde el informe Sitemaps.

La etiqueta no se activa mientras la variable esté vacía. La verificación final y el envío del sitemap requieren acceso a la cuenta de Search Console.

### SEO local externo

- Mantener nombre, teléfono, sitio web y ubicación consistentes en los perfiles profesionales.
- En Google Business Profile, utilizar el nombre real y una categoría principal precisa; completar dirección o área de servicio solo según el lugar donde se atiende presencialmente.
- No publicar una dirección residencial ni crear un perfil si no se cumplen los requisitos de atención presencial de Google.
- Añadir el enlace del sitio web a directorios profesionales verificados y mantener actualizados los datos de contacto.

### Palabras clave de referencia
- Psicóloga en Libertador San Martín
- Psicóloga en Entre Ríos
- Terapia psicológica presencial y online
- Terapia de pareja
- Psicodiagnóstico

## ⚡ Performance

### Optimizaciones
- ✅ Image optimization con next/image
- ✅ Font optimization con next/font
- ✅ Code splitting automático
- ✅ CSS minification
- ✅ Optimización de fuentes
- ✅ Compresión GZIP

## ♿ Accesibilidad

- La conformidad WCAG debe confirmarse mediante una auditoría completa; no se declara como certificada.
- ✅ Semantic HTML
- ✅ Labels en formularios
- ✅ Alt text en imágenes
- ✅ Contraste de colores comprobado
- ✅ Navegación por teclado
- ✅ ARIA labels donde necesario

## 📱 WhatsApp Integration

### Cómo Funciona
1. Usuario completa formulario
2. Validación client-side
3. Se genera link de WhatsApp con mensaje pre-relleno
4. Se abre WhatsApp Web/app
5. Usuario puede enviar o modificar mensaje

### Formato del Mensaje
```
Hola, soy {nombre}.
Email: {email}

Me gustaría solicitar información sobre terapia.
Mensaje: {mensaje}
```

### Configuración
- Número de WhatsApp en `.env.local`
- Botón flotante visible después de scroll
- Múltiples CTAs en página

## 📊 Monitoreo

### Herramientas Recomendadas
- [Google Search Console](https://search.google.com/search-console)
- [Google Analytics 4](https://analytics.google.com)
- [PageSpeed Insights](https://pagespeed.web.dev)
- [GTmetrix](https://gtmetrix.com)

## 🐛 Troubleshooting

### "Módulo no encontrado"
```bash
rm -rf .next node_modules
npm install
npm run dev
```


## 📄 Licencia

Este proyecto está bajo licencia MIT. Úsalo libremente.

---


**Última actualización**: 12 de marzo de 2026
