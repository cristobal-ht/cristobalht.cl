# cristobalht.cl

Sitio personal de **Cristóbal Hernández**, desarrollador de IA y automatización: portafolio, blog y CV.

**En vivo:** [cristobalht.cl](https://cristobalht.cl)

## Qué hay aquí

| Sección | Contenido |
| --- | --- |
| [Trabajo](https://cristobalht.cl/trabajo) | Casos de La Patroncita (sistema de gestión en producción), CRM Neo Pudú, Neo Pudú y OPS Logística, con capturas y mapas de arquitectura. |
| [Cómo construyo](https://cristobalht.cl/como-construyo) | El sistema bi motor: dos modelos que programan bajo un guardia anti borrado y siete compuertas automáticas. |
| [Blog](https://cristobalht.cl/blog) | Notas sobre IA aplicada y automatización. |
| [CV](https://cristobalht.cl/cv) | CV en HTML y PDF. |
| [/v1](https://cristobalht.cl/v1) | La primera versión del sitio (Flask), archivada tal como estaba. |

Los repositorios de los proyectos son privados; el sitio muestra el trabajo con capturas, diagramas y cifras tomadas de cada repositorio.

## Stack

- [Astro](https://astro.build) 7, salida estática.
- TypeScript, CSS propio con tokens (sin framework de estilos).
- Tipografía Geist autoalojada.
- Imágenes optimizadas a WebP en el build.
- Despliegue en Cloudflare Pages.

Decisiones que vale la pena mirar:

- `build.format: 'file'` genera `/ruta.html`, que Cloudflare Pages sirve en `/ruta` sin barra final. Así se conservan URLs que terceros tienen registradas, como las legales del bot de WhatsApp.
- Accesibilidad WCAG 2.1 AA revisada con axe en modo claro y oscuro.
- Un solo momento de movimiento (la vista previa de proyectos que sigue al cursor), desactivado con `prefers-reduced-motion` y en pantallas táctiles.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run preview
```

Requiere Node 22.

## Estructura

```
src/
  pages/            rutas (una página por proyecto en pages/trabajo/)
  components/       diagramas, galerías y lista de proyectos
  content/blog/     entradas en Markdown (status: published para publicar)
  data/trabajo.ts   lista de proyectos
  styles/global.css tokens de color, tipografía y espaciado
public/
  v1*.html, static/ versión anterior archivada
  cv/               CV en PDF
  _redirects        redirecciones de las URLs antiguas
```

## Cloudflare Pages

- Comando de build: `npm run build`
- Directorio de salida: `dist`
- Variable `NODE_VERSION=22`

---

© Cristóbal Hernández. El código se puede leer como referencia; el contenido, las imágenes y los textos no se pueden reutilizar.
