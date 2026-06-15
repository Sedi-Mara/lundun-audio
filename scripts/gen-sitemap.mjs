// Generates public/sitemap.xml from the shared route manifest so it can never
// drift from the actual routes. Runs before `vite build` (see package.json).
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { BASE_URL, ROUTES } from './seo-routes.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const lastmod = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

const urlEntries = ROUTES.map(({ path, changefreq, priority }) => {
  const loc = `${BASE_URL}${path}`;
  return `  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${loc}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${loc}"/>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}).join('\n\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">

${urlEntries}

</urlset>
`;

const out = resolve(__dirname, '..', 'public', 'sitemap.xml');
writeFileSync(out, xml, 'utf8');
console.log(`[gen-sitemap] wrote ${ROUTES.length} URLs to public/sitemap.xml (lastmod ${lastmod})`);
