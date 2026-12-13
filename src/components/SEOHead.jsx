import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { seoConfig, SITE_URL, SITE_NAME, DEFAULT_IMAGE } from '../data/seoConfig';
import { homeFaq } from '../data/faq';
import { pageDates } from '../data/pageDates';

/**
 * Dinamik SEO Head komponenti
 * Statik səhifələr üçün meta tag-lar, JSON-LD Schema.org məlumatları,
 * Open Graph, Twitter Card və robots meta-sını idarə edir.
 *
 * Blog post və xidmət detail səhifələri öz <Helmet>-lərini istifadə edir.
 */

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService'],
  '@id': `${SITE_URL}/#organization`,
  name: 'Netra Marketing',
  alternateName: 'Netra Marketinq',
  url: SITE_URL,
  logo: DEFAULT_IMAGE,
  image: DEFAULT_IMAGE,
  description: 'Netra Marketing Azərbaycanda SMM, sosial media idarəçiliyi, rəqəmsal marketinq, reklam, SEO, Google Ads və veb sayt xidmətləri təqdim edir.',
  telephone: '+994519784946',
  foundingDate: '2021',
  founder: {
    '@type': 'Person',
    '@id': `${SITE_URL}/arzuman-orucov#person`,
    name: 'Arzuman Orucov',
    jobTitle: 'Marketoloq, təsisçi',
    url: `${SITE_URL}/arzuman-orucov`,
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Qara Qarayev 81',
    addressLocality: 'Bakı',
    addressRegion: 'Nizami rayonu',
    addressCountry: 'AZ',
  },
  hasMap: 'https://maps.google.com/maps?cid=7501108119738801142',
  areaServed: {
    '@type': 'Country',
    name: 'Azerbaijan',
  },
  sameAs: [
    'https://www.instagram.com/netra.marketing',
    'https://www.tiktok.com/@netra.reqemsal.marketing',
    'https://maps.google.com/maps?cid=7501108119738801142',
  ],
  priceRange: '200 AZN - 1350 AZN',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '18:00',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+994519784946',
    contactType: 'customer service',
    availableLanguage: ['Azerbaijani', 'Russian'],
  },
};

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: homeFaq.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  inLanguage: 'az',
  publisher: { '@id': `${SITE_URL}/#organization` },
  name: SITE_NAME,
  url: SITE_URL,
};

const getBreadcrumbSchema = (path) => {
  const breadcrumbs = [{ name: 'Ana Səhifə', url: SITE_URL }];

  if (path === '/haqqimizda') {
    breadcrumbs.push({ name: 'Haqqımızda', url: `${SITE_URL}/haqqimizda` });
  } else if (path === '/xidmetlerimiz') {
    breadcrumbs.push({ name: 'Xidmətlərimiz', url: `${SITE_URL}/xidmetlerimiz` });
  } else if (path === '/paketler') {
    breadcrumbs.push({ name: 'Paketlər', url: `${SITE_URL}/paketler` });
  } else if (path === '/kataloq') {
    breadcrumbs.push({ name: 'Kataloq', url: `${SITE_URL}/kataloq` });
  } else if (path === '/blog') {
    breadcrumbs.push({ name: 'Blog', url: `${SITE_URL}/blog` });
  } else if (seoConfig[path]?.breadcrumb) {
    breadcrumbs.push({ name: seoConfig[path].breadcrumb, url: `${SITE_URL}${path}` });
  }

  if (breadcrumbs.length <= 1) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
};

// WebSite + Organization (ProfessionalService) schema-ları bütün ictimai səhifələrdə.
// AI axtarış sistemləri səhifəni ayrıca oxuyur: yalnız @id istinadı kifayət etmir, ad, loqo,
// telefon və ünvan hər səhifədə olmalıdır. Bloq/xidmət/iş nümunəsi səhifələri də bunu alır.
export const SiteSchema = () => {
  const { pathname } = useLocation();
  if (pathname.startsWith('/admin')) return null;
  return (
    <Helmet defer={false}>
      {/* Öz Helmet-i olan səhifələrdə (xidmət, bloq...) JS-dən sonra lang itməsin */}
      <html lang="az" />
      <script type="application/ld+json">{JSON.stringify(WEBSITE_SCHEMA)}</script>
      <script type="application/ld+json">{JSON.stringify(ORGANIZATION_SCHEMA)}</script>
    </Helmet>
  );
};

const SEOHead = () => {
  const location = useLocation();
  const path = location.pathname;

  // Dinamik marşrutlar (blog post, service detail) öz Helmet-lərini istifadə edir
  // Bu komponent yalnız statik marşrutlar üçün default meta tag-ları təyin edir
  if (
    (path.startsWith('/blog/') && path !== '/blog') ||
    (path.startsWith('/xidmetlerimiz/') && path !== '/xidmetlerimiz') ||
    path === '/smm-xidmeti' ||
    path === '/arzuman-orucov' ||
    path.startsWith('/real-is-numuneleri')
  ) {
    return null;
  }

  // Tanınmayan ünvanlar (404, admin) ana səhifənin meta/canonical-ını götürməsin
  const config = seoConfig[path];
  if (!config) return null;
  const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`;
  const robots = config.robots || 'index, follow';
  const isHome = path === '/';
  const breadcrumbSchema = getBreadcrumbSchema(path);

  return (
    <Helmet defer={false}>
      {/* Əsas Meta */}
      <html lang="az" />
      <title>{config.title}</title>
      <meta name="description" content={config.description} />
      {config.keywords && <meta name="keywords" content={config.keywords} />}
      <meta name="robots" content={robots} />
      <meta name="author" content={SITE_NAME} />

      {/* Canonical URL */}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={config.title} />
      <meta property="og:description" content={config.description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content={config.ogType || 'website'} />
      <meta property="og:image" content={DEFAULT_IMAGE} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${SITE_NAME} — Rəqəmsal Marketinq`} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="az_AZ" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={config.title} />
      <meta name="twitter:description" content={config.description} />
      <meta name="twitter:image" content={DEFAULT_IMAGE} />
      <meta name="twitter:image:alt" content={`${SITE_NAME} — Rəqəmsal Marketinq`} />

      {/* WebSite və Organization schema-ları hər səhifədə SiteSchema-dan gəlir */}
      {isHome && (
        <script type="application/ld+json">
          {JSON.stringify(FAQ_SCHEMA)}
        </script>
      )}

      {/* JSON-LD: WebPage + real dateModified (Haqqımızda öz AboutPage-ini verir) */}
      {path !== '/haqqimizda' && (
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: config.title,
            inLanguage: 'az',
            isPartOf: { '@id': `${SITE_URL}/#website` },
            publisher: { '@id': `${SITE_URL}/#organization` },
            ...(isHome ? { about: { '@id': `${SITE_URL}/#organization` } } : {}),
            ...(pageDates[path] ? { dateModified: pageDates[path] } : {}),
          })}
        </script>
      )}

      {/* JSON-LD: BreadcrumbList (ana səhifə xaric) */}
      {breadcrumbSchema && (
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      )}
    </Helmet>
  );
};

export default SEOHead;
