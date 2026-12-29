import { defineConfig } from 'astro/config';
// Genera archivos simples: sirven igual en Cloudflare y en Vercel
export default defineConfig({
  site: 'https://www.club-basa.com',
  trailingSlash: 'never',
  build: { format: 'file' },
});
