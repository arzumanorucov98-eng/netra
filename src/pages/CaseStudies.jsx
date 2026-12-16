import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import { caseStudies } from '../data/caseStudies';
import ParticleNetwork from '../components/ParticleNetwork';
import { CaseCard } from '../components/CaseCarousel';
import { pageDates, formatAzDate } from '../data/pageDates';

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
      <meta property="og:image" content={`${SITE}/is-numuneleri/cleaning-express-card.jpg`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={TITLE} />
      <meta name="twitter:description" content={DESCRIPTION} />
      <meta name="twitter:image" content={`${SITE}/is-numuneleri/cleaning-express-card.jpg`} />
      <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': `${URL}#webpage`,
        name: 'Real iş nümunələri',
        url: URL,
        inLanguage: 'az',
        isPartOf: { '@id': `${SITE}/#website` },
        publisher: { '@id': `${SITE}/#organization` },
        dateModified: pageDates['/real-is-numuneleri'],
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

    <div className="relative bg-secondary text-white overflow-hidden">
      <ParticleNetwork />
      <div className="relative z-10 container mx-auto px-4 py-14 md:py-20 max-w-6xl">
        <nav className="text-sm text-slate-400 mb-6 text-center" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-white">Ana Səhifə</Link> <span className="mx-1">/</span> <span>Real iş nümunələri</span>
        </nav>
        <h1 className="text-center text-3xl md:text-5xl font-extrabold leading-tight max-w-3xl mx-auto">
          <span className="metal-text">Hər müştəri üçün ayrıca sistem qururuq</span>
        </h1>
        <p className="mt-4 text-center text-sm md:text-base font-semibold uppercase tracking-[0.2em] text-slate-300">işlərimizə yaxından baxın</p>
        <p className="mt-5 text-center text-slate-300 max-w-2xl mx-auto">
          Təmizlik, tikinti, tibb, məhəccər və avtomatik qapı şirkətləri üçün etdiyimiz SMM, video və dizayn işləri. Karta basın, layihə haqqında ətraflı oxuyun.
        </p>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudies.map((c) => <CaseCard key={c.slug} c={c} />)}
        </div>

        <section className="mt-16 grid lg:grid-cols-2 gap-8 text-slate-300 leading-relaxed">
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">Bu layihələrdə nə edirik?</h2>
            <p>
              Bu səhifədə Netra Marketing-in Bakıda müxtəlif sahələrdə çalışan bizneslərlə gördüyü işlər toplanıb: təmizlik şirkətləri,
              tikinti və təbii daş, məhəccər sistemləri, avtomatik qapılar, tibb (nevroloq həkim) və uşaq geyimləri mağazası.
              Hər kartda müştərinin kim olduğu, qarşısındakı məsələ, bizim konkret olaraq nə etdiyimiz və Instagram səhifəsindən ekran görüntüləri var.
            </p>
            <p>
              İşlərin çoxu SMM idarəçiliyidir: kontent planı, Reels və video çəkiliş, montaj, post və kampaniya dizaynları, highlight-ların qurulması.
              Bəzi layihələrdə səhifəni sıfırdan qurmuşuq — brend rəngləri, üslub və ilk kampaniyalar daxil olmaqla.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">Niyə hər layihə fərqlidir?</h2>
            <p>
              Təmizlik xidmətində müştəri əvvəlcə qiymətə və etibara baxır, ona görə kontent qiyməti açıq göstərir və işin necə görüldüyünü sübut edir.
              Həkim üçün isə əsas məsələ bilik və etimaddır — burada faydalı izahlar ön plandadır. Tikinti və təbii daş şirkətlərində ən güclü arqument
              bitmiş işin özüdür.
            </p>
            <p>
              Ona görə hazır şablon istifadə etmirik: hər biznes üçün auditoriyanı, mesajı və formatı ayrıca seçirik. Nəticə haqqında yalnız müştərinin
              təsdiqlədiyi və səhifədə görünən faktları yazırıq. Necə işlədiyimiz haqqında ətraflı <Link to="/haqqimizda" className="text-white underline">haqqımızda</Link> səhifəsində,
              qiymətlər isə <Link to="/smm-xidmeti" className="text-white underline">SMM xidməti</Link> səhifəsindədir.
            </p>
            <p className="text-sm text-slate-400">Son yenilənmə: <time dateTime={pageDates['/real-is-numuneleri']}>{formatAzDate(pageDates['/real-is-numuneleri'])}</time></p>
          </div>
        </section>

        <div className="mt-16 rounded-3xl border border-slate-400/25 bg-[#0b1640]/85 p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold"><span className="text-white">Növbəti iş nümunəsi</span> <span className="metal-text">sizin biznesiniz ola bilər</span></h2>
          <p className="text-slate-300 mt-3 max-w-xl mx-auto">Səhifənizin linkini göndərin, pulsuz baxıb nə edə biləcəyimizi deyək.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <a href="https://wa.me/994519784946?text=Salam%2C%20s%C9%99hif%C9%99m%C9%99%20pulsuz%20baxa%20bil%C9%99rsiniz%3F" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 font-semibold text-secondary bg-gradient-to-b from-white via-slate-100 to-slate-300">
              WhatsApp ilə yazın <ArrowRight size={18} />
            </a>
            <Link to="/smm-xidmeti" className="inline-flex items-center justify-center rounded-full px-8 py-4 font-semibold border border-slate-300/50 hover:border-white">
              SMM paketləri
            </Link>
          </div>
        </div>
      </div>
    </div>
  </>
);

export default CaseStudies;
