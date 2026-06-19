// Single source of truth for build-time SEO: drives both the sitemap
// (scripts/gen-sitemap.mjs) and the per-route static meta injected into the
// built HTML (scripts/postbuild-seo.mjs).
//
// NOTE: `title`/`description` mirror the <SEO> props set inside each page
// component. If you change a page's title/description, update it here too so
// the crawler-visible static HTML stays in sync.

export const BASE_URL = 'https://lundunaudio.com';
export const DEFAULT_IMAGE = '/main_hero.png';

export const ROUTES = [
  {
    path: '/',
    title: 'International Advertising Music Production',
    description:
      "Lundun Audio creates bespoke commercial soundtracks, sonic branding, and sync-ready music for global brands and advertising agencies. SAMA award-winning composer John Lundun — trusted by Netflix, Showmax, Nando's, Game Stores, and Sony Music.",
    changefreq: 'weekly',
    priority: '1.0',
  },
  {
    path: '/services',
    title: 'Advertising Music Services — Commercial, Film & TV',
    description:
      'From TV commercial soundtracks and sonic branding to film scoring and sync licensing — Lundun Audio delivers professional audio services for international brands, agencies, and broadcasters.',
    changefreq: 'monthly',
    priority: '0.9',
  },
  {
    path: '/library',
    title: 'Sync-Ready Soundtrack Library — License for Advertising',
    description:
      "Browse Lundun Audio's sync-ready soundtrack library. Curated tracks across Amapiano, cinematic, jazz, gospel, and corporate genres — ready to license for TV commercials, digital ads, and brand campaigns worldwide.",
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    path: '/portfolio',
    title: 'Portfolio — Commercial & Brand Advertising Scores',
    description:
      "Proven commercial credits across global brands: Nando's, Game Stores, JSE, Tropika, Netflix, and Showmax. Explore how Lundun Audio crafts advertising music that drives real brand impact.",
    changefreq: 'monthly',
    priority: '0.85',
  },
  {
    path: '/contact',
    title: 'Commission Advertising Music — Get a Quote',
    description:
      'Commission a bespoke commercial soundtrack, sonic brand identity, or sync license from Lundun Audio. Serving advertising agencies, brands, and broadcasters globally. Contact John Lundun to start your project.',
    changefreq: 'yearly',
    priority: '0.8',
  },
  {
    path: '/about',
    title: 'John Lundun — Commercial Music Composer & Producer',
    description:
      "John Lundun (also known as Lundun) is a SAMA award-winning commercial music composer, producer, and audio director. With credits spanning Netflix, Showmax, Nando's, and Sony Music, he crafts advertising music that resonates globally from his studio in Pretoria.",
    changefreq: 'monthly',
    priority: '0.7',
  },
  {
    path: '/team',
    title: 'The Team — Lundun Audio Collective',
    description:
      'Meet the award-winning engineers, composers, and specialists behind Lundun Audio. A focused collective obsessed with premium sound for film, television, and advertising.',
    changefreq: 'monthly',
    priority: '0.6',
  },
];

// Mirror of SEO.jsx: a page with a `title` gets "<title> | Lundun Audio".
export const fullTitle = (title) =>
  title ? `${title} | Lundun Audio` : 'Lundun Audio — International Advertising Music Production';
