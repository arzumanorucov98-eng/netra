import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, MessageCircle, Target, LineChart, Layers, Eye } from 'lucide-react';
import ParticleNetwork from '../components/ParticleNetwork';
import { caseStudies } from '../data/caseStudies';
import { companyInfo } from '../data/content';
import { pageDates, formatAzDate } from '../data/pageDates';

const SITE = 'https://netramarketing.az';
// Şəkil hazır olanda: public/arzuman-orucov.jpg (4:5, ~640x800, <250 KB) qoy və aşağıdakını '/arzuman-orucov.jpg' et
const PHOTO = null;
const URL = `${SITE}/arzuman-orucov`;
const TITLE = 'Arzuman Orucov — Marketoloq, Netra Marketing-in təsisçisi';
const DESCRIPTION = 'Arzuman Orucov — 5 ildir bizneslərə sosial media, target reklam və rəqəmsal marketinqlə müştəri gətirən marketoloq, Netra Marketing-in təsisçisi.';

const focus = [
  { icon: Target, title: 'Target reklam', text: 'Instagram, Facebook, TikTok və Google reklamlarını müraciət və satış üçün qururam — bəyənmə üçün yox.' },
  { icon: Layers, title: 'SMM strategiyası', text: 'Səhifənin nə deyəcəyini, kimə danışacağını və hər paylaşımın hansı suala cavab verəcəyini müəyyən edirəm.' },
  { icon: Eye, title: 'Kontent və video istiqaməti', text: 'Reels, çəkiliş və dizaynın bir məqsədə xidmət etməsi üçün komandaya istiqamət verirəm.' },
  { icon: LineChart, title: 'Sayt, SEO və GEO', text: 'Bizneslərin Google-da və süni intellekt cavablarında tapılması üçün sayt və məzmun qururam.' },
];

const principles = [
  { title: 'Nəticəni rəqəmlə danışıram', text: 'Mənim üçün əsas sual “neçə nəfər bəyəndi?” deyil, “neçə nəfər yazdı və aldı?”dır.' },
  { title: 'Şablon yoxdur', text: 'Təmizlik şirkəti ilə həkimin müştərisi fərqli düşünür. Hər biznes üçün sistem sıfırdan qurulur.' },
  { title: 'Açıq danışıram', text: 'Nəyin işlədiyini də, nəyin işləmədiyini də deyirəm. Qiymət də, hesabat da aydın olur.' },
];

const Founder = () => {
  const industries = [...new Map(caseStudies.map((c) => [c.industry, c])).values()];
  return (
    <>
      <Helmet defer={false}>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={URL} />
        <meta property="og:type" content="profile" />
        <meta property="og:image" content={`${SITE}/logo.jpg`} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={`${SITE}/logo.jpg`} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          '@id': `${URL}#webpage`,
          url: URL,
          inLanguage: 'az',
          isPartOf: { '@id': `${SITE}/#website` },
          dateModified: pageDates['/arzuman-orucov'],
          name: TITLE,
          mainEntity: {
            '@type': 'Person',
            '@id': `${URL}#person`,
            name: 'Arzuman Orucov',
            jobTitle: 'Marketoloq, təsisçi',
            description: DESCRIPTION,
            url: URL,
            worksFor: { '@id': `${SITE}/#organization`, '@type': 'Organization', name: 'Netra Marketing', url: SITE },
            knowsAbout: ['SMM', 'Target reklam', 'Instagram reklamı', 'Rəqəmsal marketinq', 'SEO', 'GEO'],
            address: { '@type': 'PostalAddress', streetAddress: 'Qara Qarayev 81', addressLocality: 'Bakı', addressRegion: 'Nizami rayonu', addressCountry: 'AZ' },
          },
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Ana Səhifə', item: SITE },
            { '@type': 'ListItem', position: 2, name: 'Haqqımızda', item: `${SITE}/haqqimizda` },
            { '@type': 'ListItem', position: 3, name: 'Arzuman Orucov', item: URL },
          ],
        })}</script>
      </Helmet>

      <section className="relative bg-secondary text-white overflow-hidden">
        <ParticleNetwork />
        <div className="relative z-10 container mx-auto px-4 max-w-6xl py-10 md:py-14">
          <nav className="text-sm text-slate-400 mb-6 md:mb-8" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white">Ana Səhifə</Link> <span className="mx-1">/</span>
            <Link to="/haqqimizda" className="hover:text-white">Haqqımızda</Link> <span className="mx-1">/</span>
            <span>Arzuman Orucov</span>
          </nav>
          <div className="grid grid-cols-[7.5rem_1fr] sm:grid-cols-[10rem_1fr] md:grid-cols-[0.8fr_1.2fr] gap-x-4 sm:gap-x-6 md:gap-x-12 gap-y-6 items-center">
            <div className="row-span-1 md:row-span-2 self-center">
              <div className="relative w-full md:max-w-sm">
                <div className="absolute -inset-2 md:-inset-3 rounded-[1.5rem] md:rounded-[2rem] bg-gradient-to-br from-white/25 via-white/5 to-transparent blur-sm" aria-hidden="true" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl md:rounded-[1.75rem] border border-white/30 bg-gradient-to-b from-[#1d3aa8] to-[#0a1a5c] shadow-2xl">
                  {PHOTO ? (
                    <img src={PHOTO} alt="Arzuman Orucov — marketoloq, Netra Marketing-in təsisçisi"
                      width="640" height="800" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center" aria-hidden="true">
                      <span className="metal-text text-4xl sm:text-5xl md:text-8xl font-extrabold tracking-wide">AO</span>
                      <span className="hidden md:block mt-3 h-px w-16 bg-white/30" />
                      <span className="hidden md:block mt-3 text-xs uppercase tracking-[0.3em] text-slate-300">Netra Marketing</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="self-center md:self-end">
              <p className="text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-[0.18em] md:tracking-[0.22em] text-slate-300 leading-snug">
                Marketoloq · Netra Marketing-in təsisçisi
              </p>
              <h1 className="mt-2 md:mt-3 text-3xl sm:text-4xl md:text-6xl font-extrabold leading-[1.05]">
                <span className="metal-text">Arzuman Orucov</span>
              </h1>
              <p className="mt-2 text-sm text-slate-300 md:hidden">5 il təcrübə · Bakı</p>
            </div>

            <div className="col-span-2 md:col-span-1 md:col-start-2 md:self-start">
              <p className="text-lg md:text-xl text-slate-100 leading-relaxed">
                5 ildir bizneslərin sosial mediada sadəcə “görünməsi” ilə yox, oradan müştəri qazanması ilə məşğulam.
              </p>
              <p className="mt-4 text-slate-300 leading-relaxed">
                Sahibkarlar mənə çox vaxt eyni cümlə ilə gəlir: “Səhifəmiz var, reklam da veririk, amma müştəri gəlmir.”
                Mənim işim gözəl görünən səhifə ilə real satış arasındakı bu boşluğu bağlamaqdır.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2 text-sm">
                {['5 il təcrübə', 'Target reklam', 'SMM strategiyası', 'SEO və GEO'].map((t) => (
                  <li key={t} className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-slate-100">{t}</li>
                ))}
              </ul>
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <a href={companyInfo.whatsapp} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-white to-slate-300 text-secondary px-6 py-3 font-bold shadow-lg hover:from-slate-100">
                  <MessageCircle size={20} /> Mənə yazın
                </a>
                <Link to="/real-is-numuneleri"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 font-bold hover:bg-white/10">
                  İşlərimə baxın <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-light py-10 md:py-14">
        <div className="container mx-auto px-4 max-w-6xl grid lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-12 items-start">
          <div className="space-y-4 text-gray-700 leading-relaxed md:text-lg">
            <h2 className="text-2xl md:text-3xl font-bold text-primary">Mən kiməm</h2>
            <p>
              Son 5 ildə təmizlik şirkətlərindən tutmuş tikinti, tibb və pərakəndə satışa qədər müxtəlif sahələrdə çoxlu bizneslə işləmişəm.
              Hər birində eyni həqiqəti görmüşəm: müştəri brendi deyil, öz probleminin həllini axtarır. Kim bu həlli daha aydın göstərirsə, müştəri də ona yazır.
            </p>
            <p>
              Bu yanaşmanı sistemə çevirmək üçün <Link to="/" className="text-blue-600 font-semibold hover:underline">Netra Marketing</Link>-i qurdum.
              Komandamızla strategiya, kontent, video, dizayn, reklam və saytı bir yerdə idarə edirik ki, sahibkar marketinqi yox, biznesini düşünsün.
            </p>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-5">Nə ilə məşğul oluram</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {focus.map(({ icon: Icon, title, text }) => (
                <div key={title} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                  <Icon className="text-primary mb-2" size={24} />
                  <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 md:py-14">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-bold text-primary text-center mb-8">Necə işləyirəm</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {principles.map(({ title, text }, i) => (
              <div key={title} className="rounded-2xl bg-light p-6 border border-gray-100">
                <span className="text-3xl font-extrabold text-blue-200">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-light py-10 md:py-14">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">Birlikdə işlədiyimiz bizneslər</h2>
          <p className="text-gray-600 mb-8">Bəzi layihələrimizə yaxından baxa bilərsiniz:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {caseStudies.map((c) => (
              <Link key={c.slug} to={`/real-is-numuneleri/${c.slug}`}
                className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-800 hover:border-primary hover:text-primary transition-colors">
                {c.name}
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm text-gray-500">
            Sahələr: {industries.map((c) => c.industry.toLowerCase()).join(', ')}.
          </p>
          <p className="mt-2 text-xs text-gray-400">Son yenilənmə: <time dateTime={pageDates['/arzuman-orucov']}>{formatAzDate(pageDates['/arzuman-orucov'])}</time></p>
        </div>
      </section>

      <section className="bg-secondary text-white py-10 md:py-14">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4"><span className="metal-text">Biznesiniz haqqında danışaq</span></h2>
          <p className="text-slate-300 mb-8">Səhifənizə və reklamınıza baxım, nəyin müştəri gətirmədiyini birlikdə tapaq.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={companyInfo.whatsapp} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-white to-slate-300 text-secondary px-7 py-3 font-bold shadow-lg hover:from-slate-100">
              <MessageCircle size={20} /> WhatsApp-da yazın
            </a>
            <Link to="/real-is-numuneleri"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-7 py-3 font-bold hover:bg-white/10">
              İşlərimizə baxın <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Founder;
