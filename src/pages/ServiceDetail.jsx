import { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { servicesList as defaultServicesList } from '../data/content';
import { getServices } from '../firebase/api';
import { getSnapshot } from '../firebase/snapshot';
import { serviceSeo, mergeServices, serviceHref } from '../data/serviceSeo';
import { pageDates, formatAzDate } from '../data/pageDates';
import CallbackForm from '../components/CallbackForm';
import { waLink } from '../utils/wa';

/**
 * Markdown məzmunundakı linkləri React Router <Link> komponentinə çevirən parser
 */
const renderContentWithLinks = (text) => {
  const parts = text.split(/(\[.*?\]\(\/.*?\))/g);
  return parts.map((part, i) => {
    const linkMatch = part.match(/\[(.*?)\]\((\/.*?)\)/);
    if (linkMatch) {
      return (
        <Link
          key={i}
          to={linkMatch[2]}
          className="text-blue-600 hover:text-blue-800 underline font-medium transition-colors"
        >
          {linkMatch[1]}
        </Link>
      );
    }
    return part;
  });
};

// Ardıcıl <li>-ləri <ul>/<ol> içinə yığır (siyahı elementləri siyahısız qalmasın, ekran oxuyucular və Lighthouse üçün)
const groupListItems = (nodes) => {
  const out = [];
  let buf = [];
  let tag = null;
  const flush = () => {
    if (buf.length) {
      const Tag = tag;
      out.push(<Tag key={`list-${buf[0].key}`}>{buf}</Tag>);
    }
    buf = [];
    tag = null;
  };
  nodes.forEach((node) => {
    const t = node?.type === 'li' ? (node.props.className.includes('list-decimal') ? 'ol' : 'ul') : null;
    if (!t) { flush(); out.push(node); return; }
    if (t !== tag) flush();
    tag = t;
    buf.push(node);
  });
  flush();
  return out;
};

/**
 * Markdown məzmununu HTML elementlərinə çevirən parser
 */
const renderMarkdownContent = (content) => {
  return groupListItems(content.split('\n').map((line, i) => {
    if (line.startsWith('### ')) {
      return <h3 key={i} className="text-xl font-bold text-primary mt-8 mb-3">{renderContentWithLinks(line.replace('### ', ''))}</h3>;
    }
    if (line.startsWith('## ')) {
      return <h2 key={i} className="text-2xl font-bold text-primary mt-8 mb-4">{renderContentWithLinks(line.replace('## ', ''))}</h2>;
    }
    if (line.startsWith('- ')) {
      const text = line.replace('- ', '');
      const parts = text.split(/(\*\*.*?\*\*)/g);
      return (
        <li key={i} className="ml-6 mb-2 list-disc text-gray-700">
          {parts.map((part, j) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={j}>{part.replace(/\*\*/g, '')}</strong>;
            }
            return renderContentWithLinks(part);
          })}
        </li>
      );
    }
    if (line.match(/^\d\. /)) {
      const text = line.replace(/^\d\. /, '');
      const parts = text.split(/(\*\*.*?\*\*)/g);
      return (
        <li key={i} className="ml-6 mb-2 list-decimal text-gray-700">
          {parts.map((part, j) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={j}>{part.replace(/\*\*/g, '')}</strong>;
            }
            return renderContentWithLinks(part);
          })}
        </li>
      );
    }
    if (line.trim() === '') return <br key={i} />;
    return <p key={i} className="mb-3 text-gray-700 leading-relaxed">{renderContentWithLinks(line)}</p>;
  }));
};

const ServiceDetail = () => {
  const { slug } = useParams();
  // Prerender olunmuş səhifədə Firestore xidmətləri artıq var, ilk render onlarla olur
  const [servicesList, setServicesList] = useState(() => {
    const snap = getSnapshot('services');
    return mergeServices(snap?.length ? snap : [], defaultServicesList);
  });
  // Xidmət statik datada varsa, səhifə dərhal göstərilir; Firestore arxa planda yeniləyir
  const [loading, setLoading] = useState(() => !servicesList.some(s => s.slug === slug));

  useEffect(() => {
    getServices().then(data => {
      if (data && data.length > 0) {
        setServicesList(mergeServices(data, defaultServicesList));
      }
      setLoading(false);
    }).catch(err => {
      console.error("Xidmətlər yüklənərkən xəta:", err);
      setLoading(false);
    });
  }, []);

  const found = servicesList.find(s => s.slug === slug);
  const seo = serviceSeo[slug];
  const service = found && seo ? { ...found, metaTitle: seo.metaTitle, metaDescription: seo.metaDescription } : found;

  // Əlaqədar xidmətlər (cari xidmət xaric ilk 3)
  const relatedServices = servicesList.filter(s => s.slug !== slug).slice(0, 3);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (loading) {
    return (
      <div className="py-20 bg-light min-h-screen flex items-center justify-center">
        <div className="text-xl font-bold text-primary">Yüklənir...</div>
      </div>
    );
  }

  // SMM xidmətinin əsas səhifəsi ayrıcadır
  if (slug === 'sosial-media-idareciliyi') return <Navigate to="/smm-xidmeti" replace />;

  // Xidmət tapılmadı
  if (!service) {
    return (
      <div className="py-20 bg-light min-h-screen">
        <Helmet defer={false}>
          <title>Xidmət Tapılmadı | Netra Marketing</title>
          <meta name="robots" content="noindex, follow" />
        </Helmet>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold text-primary mb-4">Xidmət Tapılmadı</h1>
          <p className="text-gray-600 mb-8">Axtardığınız xidmət mövcud deyil.</p>
          <Link to="/xidmetlerimiz" className="inline-block bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-secondary transition-colors">
            Xidmətlərə Qayıt
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet defer={false}>
        <title>{service.metaTitle}</title>
        <meta name="description" content={service.metaDescription} />
        {service.keywords && <meta name="keywords" content={service.keywords} />}
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Netra Marketing" />

        {/* Canonical */}
        <link rel="canonical" href={`https://netramarketing.az/xidmetlerimiz/${service.slug}`} />

        {/* Open Graph */}
        <meta property="og:title" content={service.metaTitle} />
        <meta property="og:description" content={service.metaDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://netramarketing.az/xidmetlerimiz/${service.slug}`} />
        <meta property="og:image" content="https://netramarketing.az/logo.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={`${service.title} — Netra Marketing`} />
        <meta property="og:locale" content="az_AZ" />
        <meta property="og:site_name" content="Netra Marketing" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={service.metaTitle} />
        <meta name="twitter:description" content={service.metaDescription} />
        <meta name="twitter:image" content="https://netramarketing.az/logo.jpg" />

        {/* JSON-LD: Service Schema */}
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          description: service.metaDescription,
          url: `https://netramarketing.az/xidmetlerimiz/${service.slug}`,
          provider: {
            '@id': 'https://netramarketing.az/#organization',
            '@type': 'Organization',
            name: 'Netra Marketing',
            url: 'https://netramarketing.az',
            telephone: '+994519784946',
          },
          areaServed: { '@type': 'City', name: 'Bakı' },
          serviceType: service.title,
          ...(String(service.price || '').match(/\d+/) ? {
            offers: {
              '@type': 'Offer',
              price: String(service.price).match(/\d+/)[0],
              priceCurrency: 'AZN',
              description: service.price,
              availability: 'https://schema.org/InStock',
            }
          } : {}),
        })}</script>

        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `https://netramarketing.az/xidmetlerimiz/${service.slug}#webpage`,
          url: `https://netramarketing.az/xidmetlerimiz/${service.slug}`,
          name: service.metaTitle,
          inLanguage: 'az',
          isPartOf: { '@id': 'https://netramarketing.az/#website' },
          publisher: { '@id': 'https://netramarketing.az/#organization' },
          ...(seo ? { dateModified: pageDates.serviceDetail } : {}),
        })}</script>

        {seo?.faq && (
          <script type="application/ld+json">{JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: seo.faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
          })}</script>
        )}

        {/* JSON-LD: BreadcrumbList */}
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Ana Səhifə', item: 'https://netramarketing.az' },
            { '@type': 'ListItem', position: 2, name: 'Xidmətlərimiz', item: 'https://netramarketing.az/xidmetlerimiz' },
            { '@type': 'ListItem', position: 3, name: service.title, item: `https://netramarketing.az/xidmetlerimiz/${service.slug}` },
          ],
        })}</script>
      </Helmet>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="py-20 bg-light min-h-screen"
      >
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link to="/" className="hover:text-blue-600 transition-colors">Ana Səhifə</Link>
            <span>/</span>
            <Link to="/xidmetlerimiz" className="hover:text-blue-600 transition-colors">Xidmətlərimiz</Link>
            <span>/</span>
            <span className="text-primary font-medium">{service.title}</span>
          </div>

          <Link 
            to="/xidmetlerimiz"
            className="mb-8 text-blue-600 hover:text-blue-800 font-semibold flex items-center transition-colors inline-flex"
          >
            <ArrowLeft size={18} className="mr-2" /> Bütün xidmətlərə qayıt
          </Link>

          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4 mt-6">
            {service.title}
          </h1>
          <p className="text-xl text-gray-600 mb-8">{service.description}</p>

          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed bg-white p-8 rounded-2xl shadow-md border border-gray-100 mb-8">
            {renderMarkdownContent(service.content)}
          </div>

          {seo?.body && (
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed bg-white p-8 rounded-2xl shadow-md border border-gray-100 mb-8">
              {renderMarkdownContent(seo.body)}
              <p className="mt-6 text-sm text-gray-500 not-prose">Son yenilənmə: <time dateTime={pageDates.serviceDetail}>{formatAzDate(pageDates.serviceDetail)}</time></p>
            </div>
          )}

          {seo?.faq && (
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-primary mb-4">Tez-tez verilən suallar</h2>
              <div className="space-y-3">
                {seo.faq.map(({ q, a }) => (
                  <details key={q} className="group bg-white rounded-xl border border-gray-200 shadow-sm">
                    <summary className="cursor-pointer list-none p-5 font-semibold text-gray-900 flex justify-between gap-4">
                      <h3 className="text-base md:text-lg m-0">{q}</h3>
                      <span className="text-primary transition-transform group-open:rotate-45 text-xl leading-none">+</span>
                    </summary>
                    <p className="px-5 pb-5 text-gray-600 leading-relaxed">{a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {service.price && (
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center gap-3">
              <span className="font-bold text-primary text-xl">Xidmətin Qiyməti:</span>
              {service.priceLink ? (
                <Link to={service.priceLink} className="text-blue-700 font-bold text-xl hover:underline">
                  {service.price}
                </Link>
              ) : (
                <span className="text-blue-700 font-bold text-xl">{service.price}</span>
              )}
            </div>
          )}

          {/* CTA */}
          <div className="mt-12 bg-primary text-white p-8 rounded-2xl text-center" data-cta="service_end">
            <h3 className="text-2xl font-bold mb-3">{service.title} xidmətindən yararlanmaq istəyirsiniz?</h3>
            <p className="text-gray-300 mb-6">Bizimlə əlaqə saxlayın, pulsuz konsultasiya alın!</p>
            <a href={waLink(`Salam, ${service.title} xidməti barədə məlumat almaq istəyirəm`)} target="_blank" rel="noopener noreferrer" className="inline-block bg-white text-primary px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors">
              WhatsApp-dan Yazın
            </a>
            <div className="mt-6 pt-6 border-t border-white/15 text-left max-w-2xl mx-auto">
              <CallbackForm topic={service.title} location="service_end_form" dark />
            </div>
          </div>

          {/* Əlaqədar Xidmətlər */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-primary mb-6">Digər Xidmətlərimiz</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedServices.map(rs => (
                <Link
                  key={rs.slug}
                  to={serviceHref(rs.slug)}
                  className="bg-white p-5 rounded-xl shadow-md border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all group"
                >
                  <div className="bg-blue-50 p-3 rounded-full text-blue-600 w-fit mb-3">
                    <CheckCircle2 size={20} />
                  </div>
                  <h3 className="font-bold text-primary group-hover:text-blue-600 transition-colors">{rs.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{rs.description}</p>
                  <span className="text-blue-600 text-sm font-semibold flex items-center gap-1 mt-3">
                    Ətraflı <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default ServiceDetail;
