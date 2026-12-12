import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, MessageCircle, Target, LineChart, Layers, Eye } from 'lucide-react';
import ParticleNetwork from '../components/ParticleNetwork';
import { caseStudies } from '../data/caseStudies';
import { companyInfo } from '../data/content';

const SITE = 'https://netramarketing.az';
const URL = `${SITE}/arzuman-orucov`;
const TITLE = 'Arzuman Orucov — Marketoloq, Netra Marketing-in təsisçisi';
const DESCRIPTION = 'Arzuman Orucov — 5 ildir bizneslərə sosial media, target reklam və rəqəmsal marketinqlə müştəri gətirən marketoloq, Bakıdakı Netra Marketing agentliyinin təsisçisi.';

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
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          url: URL,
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
            address: { '@type': 'PostalAddress', addressLocality: 'Bakı', addressCountry: 'AZ' },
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
        <div className="relative z-10 container mx-auto px-4 py-14 md:py-20 max-w-4xl text-center">
          <nav className="text-sm text-slate-400 mb-8" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white">Ana Səhifə</Link> <span className="mx-1">/</span>
            <Link to="/haqqimizda" className="hover:text-white">Haqqımızda</Link> <span className="mx-1">/</span>
            <span>Arzuman Orucov</span>
          </nav>
          <div className="mx-auto mb-6 w-28 h-28 rounded-full border border-white/30 bg-white/10 backdrop-blur flex items-center justify-center shadow-xl" aria-hidden="true">
            <span className="metal-text text-4xl font-extrabold tracking-wide">AO</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            <span className="metal-text">Arzuman Orucov</span>
          </h1>
          <p className="mt-4 text-sm md:text-base font-semibold uppercase tracking-[0.2em] text-slate-300">
            Marketoloq · Netra Marketing-in təsisçisi
          </p>
          <p className="mt-6 text-lg md:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed">
            5 ildir bizneslərin sosial mediada sadəcə “görünməsi” ilə yox, oradan müştəri qazanması ilə məşğulam.
          </p>
        </div>
      </section>

      <section className="bg-light py-14 md:py-20">
        <div className="container mx-auto px-4 max-w-3xl space-y-6 text-lg text-gray-700 leading-relaxed">
          <h2 className="text-2xl md:text-3xl font-bold text-primary">Mən kiməm</h2>
          <p>
            Çox sahibkar mənə eyni cümlə ilə gəlir: “Səhifəmiz var, paylaşım edirik, reklam da veririk, amma müştəri gəlmir.”
            Mənim işim məhz bu boşluğu bağlamaqdır — gözəl görünən səhifə ilə real satış arasındakı məsafəni.
          </p>
          <p>
            Son 5 ildə təmizlik şirkətlərindən tutmuş tikinti, tibb və pərakəndə satışa qədər müxtəlif sahələrdə çoxlu bizneslə işləmişəm.
            Hər birində gördüyüm bir həqiqət var: müştəri brendi deyil, öz probleminin həllini axtarır. Kim bu həlli daha aydın göstərirsə, müştəri də ona yazır.
          </p>
          <p>
            Bu yanaşmanı sistemə çevirmək üçün <Link to="/" className="text-blue-600 font-semibold hover:underline">Netra Marketing</Link>-i qurdum.
            Bu gün komandamızla strategiya, kontent, video, dizayn, reklam və saytı bir yerdə idarə edirik ki, sahibkar marketinqi yox, biznesini düşünsün.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold text-primary text-center mb-10">Nə ilə məşğul oluram</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {focus.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-gray-100 bg-light p-6 shadow-sm">
                <Icon className="text-primary mb-3" size={28} />
                <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-light py-14 md:py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold text-primary text-center mb-10">Necə işləyirəm</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {principles.map(({ title, text }, i) => (
              <div key={title} className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
                <span className="text-3xl font-extrabold text-blue-200">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">Birlikdə işlədiyimiz bizneslər</h2>
          <p className="text-gray-600 mb-8">Bəzi layihələrimizə yaxından baxa bilərsiniz:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {caseStudies.map((c) => (
              <Link key={c.slug} to={`/real-is-numuneleri/${c.slug}`}
                className="rounded-full border border-gray-200 bg-light px-4 py-2 text-sm font-medium text-gray-800 hover:border-primary hover:text-primary transition-colors">
                {c.name}
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm text-gray-500">
            Sahələr: {industries.map((c) => c.industry.toLowerCase()).join(', ')}.
          </p>
        </div>
      </section>

      <section className="bg-secondary text-white py-14 md:py-16">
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
