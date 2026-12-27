# Club BASA — www.club-basa.com

Sitio del club, sus herramientas, el equipo y el negocio. Hecho con Astro: genera archivos simples, sin servidor ni base de datos.

## Dónde se cambia cada cosa

| Quiero cambiar | Archivo |
|---|---|
| Horario, WhatsApp, dirección, precio de primera visita, hora de la presentación | `src/data/sitio.js` |
| Agregar o quitar una herramienta | `src/data/herramientas.js` |
| Fotos del equipo | `src/data/fotos.js` y `src/fotos/` |
| Textos de una página | `src/pages/` |
| Colores y letra | `src/estilos/base.css` |

Para no saturar: la portada solo resume y enlaza. Lo nuevo va en su página; si no cabe en ninguna, se crea una en `src/pages/`.

## Publicar

- Cambios por rama y pull request a `main`. Solo se fusiona con el visto bueno de Luigi.
- Cloudflare: comando de build `npm run build`, comando de deploy `npx wrangler deploy`.
- `public/_redirects` y `public/_headers` son para Cloudflare; `vercel.json` hace lo mismo en Vercel. Si cambias uno, cambia el otro.
- Probar en la computadora: `npm install` y `npm run dev`.

## Fotos

Las del equipo son ilustrativas, de [Unsplash](https://unsplash.com/license), hasta poner las reales. La fachada y los panquecitos son del club. No publicar fotos de personas sin su permiso.
