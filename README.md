# Landing page — Lic. Ana Luz Querencio

Sitio institucional de presentación profesional para la Lic. Ana Luz Querencio, psicóloga en Libertador San Martín, Entre Ríos.

## Tecnología

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- ESLint 9

## Secciones publicadas

- Inicio
- Sobre mí
- Servicios
- Coberturas
- Motivos de consulta
- Contacto

La sección de testimonios y sus textos se conservan en el repositorio, pero no se importan ni se muestran en la página principal.

## Contacto por WhatsApp

El formulario se ejecuta en el navegador. Valida los campos, prepara un enlace de WhatsApp con el mensaje y abre WhatsApp para que la persona revise y envíe el contenido. El sitio no cuenta con un endpoint propio para recibir ni almacenar esos formularios.

El teléfono de WhatsApp se obtiene de `NEXT_PUBLIC_WHATSAPP_PHONE` y, si no se define, utiliza el valor de respaldo de `lib/constants.ts`.

## SEO técnico

- Metadata centralizada: título, descripción, canonical, Open Graph y Twitter Cards.
- Datos estructurados Schema.org en JSON-LD.
- `robots.txt` y `sitemap.xml` generados por rutas de metadata de Next.js.
- URL pública centralizada en `NEXT_PUBLIC_SITE_URL`.
- Secciones internas de la landing representadas como fragmentos de una única URL indexable.

Antes de publicar en un dominio definitivo, configurar `NEXT_PUBLIC_SITE_URL` con la URL HTTPS final y generar nuevamente el build.

## Cabeceras de seguridad

Las cabeceras comunes se configuran en `next.config.js` para que puedan aplicarse tanto en Vercel como en un despliegue Node.js autogestionado:

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` restringiendo cámara, micrófono y geolocalización.
- `Strict-Transport-Security` para producción bajo HTTPS.

La Content Security Policy (CSP) queda pendiente de una revisión específica de recursos y pruebas de funcionamiento; no se declara configurada actualmente.

## Variables de entorno

Tomar `.env.local.example` como referencia y crear `.env.local` para desarrollo.

Variables principales:

- `NEXT_PUBLIC_SITE_URL`: URL base utilizada para canonical, Open Graph, JSON-LD, sitemap y robots.
- `NEXT_PUBLIC_SITE_NAME`: nombre público del sitio.
- `NEXT_PUBLIC_WHATSAPP_PHONE`: teléfono de WhatsApp en formato internacional, solo dígitos.
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`: valor opcional de verificación de Search Console.

Las variables con prefijo `NEXT_PUBLIC_` se incorporan al código del navegador durante el build. No guardar secretos en variables públicas ni subir `.env.local` al repositorio.

## Comandos

```bash
npm install
npm run dev
npm run lint
npm run build
npm run start
```

## Auditoría automatizada

El workflow `.github/workflows/seo-performance.yml` ejecuta:

- Instalación de dependencias.
- ESLint y build de producción.
- Inicio del servidor de producción.
- Comprobaciones de metadata, canonical, JSON-LD, robots, sitemap y ausencia de la sección de testimonios.
- Comprobación de cabeceras de seguridad.
- Lighthouse en tres ejecuciones móviles y una de escritorio.
- Informe de auditoría de dependencias.

Los informes Lighthouse y npm audit se guardan como artefactos de GitHub Actions durante 14 días.

### Última medición automatizada

En la ejecución del 17/12/2026 (tres muestras móviles y una de escritorio):

- Móvil: Performance 93, 92 y 97 (mediana 93); Accesibilidad 100; Buenas prácticas 100; SEO 100.
- Móvil: LCP mediano 3,18 s; TBT mediano 33 ms; CLS 0,0007.
- Escritorio: Performance 100; Accesibilidad 100; Buenas prácticas 100; SEO 100; LCP 0,69 s.
- Lighthouse confirma que la imagen LCP del Hero ahora se descubre en el HTML inicial, no usa lazy loading y tiene `fetchpriority=high`. El LCP móvil sigue por encima de 2,5 s; el diagnóstico anterior atribuyó la mayor parte del retraso al renderizado del Hero, por lo que no se alteró su composición visual para perseguir una puntuación.

La auditoría de dependencias de esa misma ejecución detectó 7 vulnerabilidades transitivas: 3 moderadas, 3 altas y 1 crítica. npm indicó que existen actualizaciones correctivas disponibles. La corrección del árbol de dependencias y la regeneración del lockfile quedan pendientes de la instalación local, donde se validará el resultado antes de migrar el workflow a `npm ci`.

Mientras se actualiza el lockfile desde el entorno local, el workflow utiliza temporalmente `npm install`. Una vez sincronizados y probados `package.json` y `package-lock.json`, se debe cambiar a `npm ci` para instalaciones reproducibles.

## Publicación

La plataforma de hosting y el dominio definitivo todavía deben confirmarse. Para un dominio propio, configurar la variable `NEXT_PUBLIC_SITE_URL` antes de compilar y verificar DNS, HTTPS, redirecciones y Search Console en el entorno final.
