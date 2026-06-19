import { Helmet } from 'react-helmet-async';

const BASE_URL = 'https://lundunaudio.com';

// John Lundun's verified profiles — used for entity disambiguation (sameAs).
const SOCIAL_PROFILES = [
  'https://music.apple.com/za/artist/john-lundun/583567559',
  'https://open.spotify.com/artist/0yZ5REAJnSQ71pr9yC9CVk',
  'https://za.linkedin.com/in/john-lundun-9b357162',
  'https://www.instagram.com/johnlundun/',
];

// Stable @ids so the Person and Organization entities can cross-reference each
// other (founder / worksFor) and Google merges them into one knowledge graph.
const PERSON_ID = `${BASE_URL}/#john-lundun`;
const ORG_ID = `${BASE_URL}/#organization`;

// Standalone Person entity, emitted on EVERY page (independent of the page's
// own jsonLd). This is the primary signal for ranking on the name searches
// "John Lundun" and "Lundun" — a dedicated, linkable person entity with
// alternateName + sameAs, rather than a person merely nested as an org founder.
const PERSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'John Lundun',
  alternateName: ['Lundun', 'John Lundun Music'],
  url: `${BASE_URL}/about`,
  mainEntityOfPage: `${BASE_URL}/about`,
  image: `${BASE_URL}/main_hero.png`,
  jobTitle: 'Commercial Music Composer, Producer & Audio Director',
  description:
    "John Lundun — known professionally as Lundun — is a SAMA award-winning commercial music composer, producer, and audio director, and the founder of Lundun Audio. He composes advertising music, sonic branding, film and TV scores, and Amapiano for brands and broadcasters including Netflix, Showmax, Nando's, Game Stores, and Sony Music.",
  worksFor: { '@type': 'Organization', '@id': ORG_ID, name: 'Lundun Audio', url: BASE_URL },
  knowsAbout: [
    'Advertising Music',
    'Commercial Soundtrack Composition',
    'Sonic Branding',
    'Film & TV Scoring',
    'Sync Licensing',
    'Amapiano',
    'Music Production',
  ],
  nationality: { '@type': 'Country', name: 'South Africa' },
  homeLocation: {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Pretoria',
      addressRegion: 'Gauteng',
      addressCountry: 'ZA',
    },
  },
  award: 'SAMA Award — Best Produced Album',
  sameAs: SOCIAL_PROFILES,
};

/**
 * SEO component with full meta tags, Open Graph, Twitter Cards,
 * hreflang international targeting, and JSON-LD structured data.
 */
export default function SEO({
  title,
  description,
  path = '/',
  image = '/main_hero.png',
  jsonLd = null,
  noindex = false,
}) {
  const fullTitle = title ? `${title} | Lundun Audio` : 'Lundun Audio — International Advertising Music Production';
  const fullUrl = `${BASE_URL}${path}`;
  const fullImage = image.startsWith('http') ? image : `${BASE_URL}${image}`;

  // Breadcrumb trail (Home > Current) for non-home pages — helps Google show
  // a breadcrumb in results instead of a bare URL.
  const breadcrumbLd = path !== '/' && title
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: title, item: fullUrl },
        ],
      }
    : null;

  // Default JSON-LD: ProfessionalService focused on advertising music
  const defaultJsonLd = {
    '@context': 'https://schema.org',
    '@type': ['ProfessionalService', 'MusicGroup'],
    '@id': ORG_ID,
    name: 'Lundun Audio',
    alternateName: 'Lundun',
    url: BASE_URL,
    logo: `${BASE_URL}/favicon-512.png`,
    image: fullImage,
    description:
      'Lundun Audio is an international advertising music production studio led by SAMA award-winning composer John Lundun. We create bespoke commercial soundtracks, sonic branding, film scores, and sync-ready music for brands, advertising agencies, and broadcasters worldwide.',
    priceRange: '$$',
    founder: { '@id': PERSON_ID },
    employee: { '@id': PERSON_ID },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Pretoria',
      addressRegion: 'Gauteng',
      addressCountry: 'ZA',
    },
    areaServed: [
      { '@type': 'Country', name: 'South Africa' },
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'Nigeria' },
      { '@type': 'Country', name: 'Kenya' },
      { '@type': 'Country', name: 'Ghana' },
      { '@type': 'Continent', name: 'Africa' },
      { '@type': 'Continent', name: 'Europe' },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'LundunJohn@gmail.com',
      telephone: '+27 76 086 6806',
      contactType: 'sales',
      availableLanguage: 'English',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Advertising Music Services',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Commercial Soundtrack Composition' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'TV & Radio Advertising Music' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sonic Branding & Brand Identity' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sync Licensing' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Film & TV Scoring' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mixing & Mastering' } },
      ],
    },
    award: 'SAMA Award — Best Produced Album',
    sameAs: SOCIAL_PROFILES,
  };

  return (
    <Helmet>
      {/* Core */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={fullUrl} />

      {/* Indexing */}
      <meta
        name="robots"
        content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}
      />
      <meta name="author" content="John Lundun" />
      <meta name="keywords" content="advertising music production, commercial music composer, TV commercial music, brand music, sonic branding, music for ads, advertising soundtrack, commercial score, sync licensing, film score composer, African advertising music, international music production, Amapiano advertising, John Lundun, Lundun Audio, Netflix music, Showmax scoring" />

      {/* International / Language targeting */}
      <link rel="alternate" hrefLang="en" href={fullUrl} />
      <link rel="alternate" hrefLang="en-ZA" href={fullUrl} />
      <link rel="alternate" hrefLang="en-GB" href={fullUrl} />
      <link rel="alternate" hrefLang="en-US" href={fullUrl} />
      <link rel="alternate" hrefLang="x-default" href={fullUrl} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Lundun Audio" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:image" content={fullImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${fullTitle} preview image`} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:locale:alternate" content="en_ZA" />
      <meta property="og:locale:alternate" content="en_GB" />

      {/* Twitter / X Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImage} />

      {/* JSON-LD Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(jsonLd || defaultJsonLd)}
      </script>
      {/* Standalone Person entity on every page — the core signal for the
          "John Lundun" / "Lundun" name searches. */}
      <script type="application/ld+json">
        {JSON.stringify(PERSON_LD)}
      </script>
      {breadcrumbLd && (
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbLd)}
        </script>
      )}
    </Helmet>
  );
}
