import { paginas } from '../data/sitio.js';
export const GET = ({ site }) =>
  new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/', ...paginas.map(([u]) => u), '/privacidad'].map((u) => `<url><loc>${new URL(u, site)}</loc></url>`).join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
