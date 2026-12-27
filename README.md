# Club BASA Acapulco — Landing

Landing page de Club de Nutrición BASA (Acapulco): primera visita, menú, panquecitos FIT y pedidos por WhatsApp.

Sitio estático (`index.html`, fotos en `img/` y `favicon.svg`), listo para Vercel u otro hosting estático.

## Cloudflare

Preparado para Cloudflare Workers (solo archivos). El sitio publicado sigue en Vercel hasta que se cambie el dominio.

- `wrangler.jsonc`: configuración. `_redirects` y `_headers`: lo mismo que `vercel.json`; si cambias uno, cambia el otro.
- `.assetsignore`: archivos que no se publican.
- Probar en la computadora: `npx wrangler dev`
