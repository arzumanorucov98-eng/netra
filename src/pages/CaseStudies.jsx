import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import { caseStudies, caseImages } from '../data/caseStudies';

const SITE = 'https://netramarketing.az';
const URL = `${SITE}/real-is-numuneleri`;
const TITLE = 'Real İş Nümunələri: SMM Layihələrimiz Bakıda | Netra Marketing';
const DESCRIPTION = 'Netra Marketing-in real iş nümunələri: təmizlik, tikinti, tibb, məhəccər və avtomatik qapı şirkətləri üçün etdiyimiz SMM, video və dizayn işləri.';

const CaseStudies = () => (
  <>
    <Helmet defer={false}>
      <title>{TITLE}</title>
      <meta name="description" content={DESCRIPTION} />
      <link rel="canonical" href={URL} />
      <meta property="og:title" content={TITLE} />
      <meta property="og:description" content={DESCRIPTION} />
      <meta property="og:url" content={URL} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={`${SITE}/is-numuneleri/cleaning-express-1.jpg`} />
      <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Real iş nümunələri',
        url: URL,
        description: DESCRIPTION,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: caseStudies.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `${URL}/${c.slug}`,
            name: c.title,
          })),
        },
      })}</script>
      <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Səhifə', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Real iş nümunələri', item: URL },
        ],
      })}</script>
    </Helmet>

    <section className="bg-gradient-to-b from-secondary to-primary text-white">
      <div className="container mx-auto px-4 py-16 md:py-20 max-w-4xl text-center">
        <nav className="text-sm text-slate-300 mb-6" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-white">Ana Səhifə</Link> <span className="mx-1">/</span> <span>Real iş nümunələri</span>
        </nav>
        <h1 className="text-3xl md:text-5xl font-bold leading-tight">Real iş nümunələri</h1>
        <p className="mt-5 text-lg text-slate-200 max-w-2xl mx-auto">
          Müştərilərimiz üçün nə etdiyimizə öz gözünüzlə baxın: təmizlik, tikinti, tibb, məhəccər və avtomatik qapı şirkətlərinin Instagram səhifələri, kontent və nəticələr.
        </p>
      </div>
    </section>

    <div className="bg-light">
      <div className="container mx-auto px-4 py-14 max-w-6xl">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudies.map((c) => (
            <Link
              key={c.slug}
              to={`/real-is-numuneleri/${c.slug}`}
              className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-shadow overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={caseImages(c.slug)[1] || caseImages(c.slug)[0]}
                  alt={`${c.name} Instagram səhifəsi — Netra Marketing işi`}
                  loading="lazy"
                  width="540"
                  height="405"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">{c.industry}</div>
                <h2 className="text-lg font-bold text-primary leading-snug">{c.name}</h2>
                <p className="text-sm text-gray-600 mt-2 flex-1">{c.services.join(' · ')}</p>
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <div className="text-xl font-extrabold text-secondary">{c.metrics[0].value}</div>
                    <div className="text-xs text-gray-500">{c.metrics[0].label}</div>
                  </div>
                  <span className="text-primary font-semibold text-sm flex items-center gap-1">
                    Ətraflı <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-14 bg-primary text-white rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold">Növbəti iş nümunəsi sizin biznesiniz ola bilər</h2>
          <p className="text-slate-200 mt-3 max-w-xl mx-auto">Səhifənizin linkini göndərin, pulsuz baxıb nə edə biləcəyimizi deyək.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <a href="https://wa.me/994519784946?text=Salam%2C%20s%C9%99hif%C9%99m%C9%99%20pulsuz%20baxa%20bil%C9%99rsiniz%3F" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-md px-8 py-4 font-semibold text-secondary bg-gradient-to-b from-white via-slate-100 to-slate-300">
              Pulsuz konsultasiya al <ArrowRight size={18} />
            </a>
            <Link to="/smm-xidmeti" className="inline-flex items-center justify-center rounded-md px-8 py-4 font-semibold border border-slate-300/50 hover:border-white">
              SMM paketlərinə bax
            </Link>
          </div>
        </div>
      </div>
    </div>
  </>
);

export default CaseStudies;
