// After `vite build`, bake per-route SEO meta into static HTML so that
// crawlers and social scrapers (which don't run JS) see correct tags.
//
// For each route we clone dist/index.html and replace the <!-- seo:start -->…
// <!-- seo:end --> block with route-specific title/description/canonical/OG/
// Twitter tags, writing dist/<route>/index.html. Vercel serves these static
// files before falling back to the SPA rewrite (rewrites only apply when no
// file matches), so /services etc. ship correct meta while client-side
// navigation (react-helmet-async) keeps everything in sync thereafter.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve, join } from 'node:path';
import { BASE_URL, DEFAULT_IMAGE, ROUTES, fullTitle } from './seo-routes.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = resolve(__dirname, '..', 'dist');
const templatePath = join(distDir, 'index.html');

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const MARKER = /<!-- seo:start[\s\S]*?seo:end -->/;

const template = readFileSync(templatePath, 'utf8');
if (!MARKER.test(template)) {
  console.error('[postbuild-seo] SEO marker block not found in dist/index.html — did Vite strip the comments? Aborting.');
  process.exit(1);
}

function blockFor(route) {
  const title = esc(fullTitle(route.title));
  const desc = esc(route.description);
  const url = `${BASE_URL}${route.path}`;
  const image = `${BASE_URL}${route.image || DEFAULT_IMAGE}`;
  return `<!-- seo:start (prerendered for ${route.path}) -->
    <title>${title}</title>
    <meta name="description" content="${desc}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Lundun Audio" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${desc}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${desc}" />
    <meta name="twitter:image" content="${image}" />
    <!-- seo:end -->`;
}

for (const route of ROUTES) {
  const html = template.replace(MARKER, blockFor(route));
  if (route.path === '/') {
    writeFileSync(templatePath, html, 'utf8');
  } else {
    const dir = join(distDir, route.path);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), html, 'utf8');
  }
}

console.log(`[postbuild-seo] prerendered meta for ${ROUTES.length} routes`);
