import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, MessageCircle, Target, Video, PenTool, Megaphone, Globe, Sparkles } from 'lucide-react';
import { companyInfo } from '../data/content';
import { caseStudies } from '../data/caseStudies';
import { pageDates, formatAzDate } from '../data/pageDates';

const SITE = 'https://netramarketing.az';

const services = [
  { icon: Target, title: 'SMM və strategiya', text: 'Səhifənin kimə, nə deyəcəyini müəyyən edir, aylıq kontent planı qururuq.', to: '/smm-xidmeti' },
  { icon: Megaphone, title: 'Target reklam', text: 'Instagram, Facebook, TikTok, Google və YouTube reklamlarını müraciət üçün qurur və idarə edirik.', to: '/xidmetlerimiz/instagram-ve-facebook-reklamlari' },
  { icon: Video, title: 'Video çəkiliş və montaj', text: 'Reels, TikTok və reklam videolarını çəkir, montaj edirik.', to: '/xidmetlerimiz/professional-video-cekilis' },
  { icon: PenTool, title: 'Dizayn və brend', text: 'Post dizaynları, loqo və brendin vizual üslubunu hazırlayırıq.', to: '/xidmetlerimiz/post-dizaynlari' },
  { icon: Globe, title: 'Veb sayt, SEO və GEO', text: 'Sayt hazırlayır, onu Google-da və süni intellekt cavablarında görünən edirik.', to: '/xidmetlerimiz/seo-geo-xidmeti' },
  { icon: Sparkles, title: 'Süni intellekt videoları', text: 'AI ilə reklam və sosial media videoları hazırlayırıq.', to: '/xidmetlerimiz/ai-suni-intellekt-video-hazirlanmasi' },
];

const steps = [
  { title: 'Biznesi öyrənirik', text: 'Nə satdığınızı, müştərinizin kim olduğunu və onun hansı suallarla qərar verdiyini aydınlaşdırırıq.' },
  { title: 'Sistemi qururuq', text: 'Strategiya, kontent planı, reklam auditoriyası və müraciət yolu — hamısı bir məqsədə xidmət edir.' },
  { title: 'İcra edirik', text: 'Çəkiliş, montaj, dizayn, paylaşım və reklamı komandamız özü həyata keçirir.' },
  { title: 'Ölçür və yaxşılaşdırırıq', text: 'Neçə müraciət gəldiyinə baxır, işləməyəni dayandırır, işləyəni böyüdürük.' },
];

const About = () => {
  const modified = pageDates['/haqqimizda'];
  const industries = [...new Set(caseStudies.map((c) => c.industry.toLowerCase()))];
  return (
    <>
      <Helmet defer={false}>
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          '@id': `${SITE}/haqqimizda#webpage`,
          url: `${SITE}/haqqimizda`,
          name: 'Netra Marketing haqqında',
          inLanguage: 'az',
          isPartOf: { '@id': `${SITE}/#website` },
          about: { '@id': `${SITE}/#organization` },
          mainEntity: { '@id': `${SITE}/#organization` },
          publisher: { '@id': `${SITE}/#organization` },
          dateModified: modified,
        })}</script>
      </Helmet>

      <section className="bg-secondary text-white">
        <div className="container mx-auto px-4 max-w-6xl py-12 md:py-16">
          <nav className="text-sm text-slate-400 mb-6" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white">Ana Səhifə</Link> <span className="mx-1">/</span> <span>Haqqımızda</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight max-w-3xl">
            <span className="metal-text">Netra Marketing haqqında</span>
          </h1>
          <p className="mt-5 text-lg md:text-xl text-slate-200 max-w-3xl leading-relaxed">
            Netra Marketing Bakıda fəaliyyət göstərən SMM və rəqəmsal marketinq agentliyidir. 5 ildir bizneslər üçün
            sosial media, reklam, video və sayt işlərini bir sistem kimi qurur və idarə edirik. Məqsədimiz gözəl səhifə deyil,
            müştərinizin sizə yazması və sizdən almasıdır.
          </p>
          <p className="mt-4 text-sm text-slate-400">Son yenilənmə: <time dateTime={modified}>{formatAzDate(modified)}</time></p>
        </div>
      </section>

      <section className="bg-light py-10 md:py-14">
        <div className="container mx-auto px-4 max-w-6xl grid lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-4 text-gray-700 leading-relaxed md:text-lg">
            <h2 className="text-2xl md:text-3xl font-bold text-primary">Biz kimik</h2>
            <p>
              Netra-nı marketoloq <Link to="/arzuman-orucov" className="text-blue-600 font-semibold hover:underline">Arzuman Orucov</Link> qurub.
              Başlanğıcdan bəri gördüyümüz ən çox rast gəlinən problem eyni idi: bizneslərin səhifəsi var, paylaşım edilir,
              reklam verilir, amma bunların heç biri bir-biri ilə əlaqəli deyil və müştəri gətirmir.
            </p>
            <p>
              Ona görə biz ayrı-ayrı xidmətlər satmaq əvəzinə sistem qururuq: strategiya, kontent, video, dizayn, reklam və
              sayt eyni məqsədə — müraciət və satışa xidmət edir. Bütün bu işləri bir komanda içində görürük ki, sahibkar
              marketinqi yox, biznesini idarə etsin.
            </p>
            <p>
              Bu illər ərzində {industries.join(', ')} kimi fərqli sahələrdə işləmişik. Hər sahənin müştərisi fərqli düşünür,
              ona görə hər layihəyə ayrıca yanaşırıq. Bəzi işlərimizi <Link to="/real-is-numuneleri" className="text-blue-600 font-semibold hover:underline">real iş nümunələri</Link> səhifəsində
              görə bilərsiniz.
            </p>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-5">Necə işləyirik</h2>
            <ol className="space-y-3">
              {steps.map(({ title, text }, i) => (
                <li key={title} className="flex gap-4 rounded-2xl bg-white p-5 border border-gray-100 shadow-sm">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-white font-bold">{i + 1}</span>
                  <span>
                    <span className="block font-bold text-gray-900">{title}</span>
                    <span className="block text-gray-600 text-sm md:text-base leading-relaxed">{text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 md:py-14">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">Nə edirik</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map(({ icon: Icon, title, text, to }) => (
              <Link key={title} to={to} className="group rounded-2xl border border-gray-100 bg-light p-5 hover:border-primary transition-colors">
                <Icon className="text-primary mb-2" size={24} aria-hidden="true" />
                <h3 className="font-bold text-gray-900 mb-1 group-hover:text-primary">{title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{text}</p>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-gray-600">
            Aylıq SMM paketləri 650 AZN-dən başlayır, yalnız reklamın idarə olunması aylıq 200 AZN-dir.
            Ətraflı: <Link to="/paketler" className="text-blue-600 font-semibold hover:underline">paketlər</Link>.
          </p>
        </div>
      </section>

      <section className="bg-light py-10 md:py-14">
        <div className="container mx-auto px-4 max-w-6xl grid md:grid-cols-2 gap-6 items-center">
          <Link to="/arzuman-orucov" className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 hover:border-primary transition-colors">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary text-white text-lg font-bold" aria-hidden="true">AO</span>
            <span>
              <span className="block text-sm text-gray-500">Təsisçi</span>
              <span className="block text-lg font-bold text-gray-900">Arzuman Orucov — marketoloq</span>
              <span className="block text-sm text-blue-600 font-semibold">Tanış olun →</span>
            </span>
          </Link>
          <div className="text-gray-700 leading-relaxed">
            <h2 className="text-xl font-bold text-primary mb-2">Əlaqə</h2>
            <p>Bakı, Azərbaycan · Bazar ertəsi – şənbə, 09:00–18:00</p>
            <p>Telefon və WhatsApp: <a href={`tel:${companyInfo.phone}`} className="text-blue-600 font-semibold">{companyInfo.phone}</a></p>
            <p>E-poçt: <a href="mailto:info@netramarketing.az" className="text-blue-600 font-semibold">info@netramarketing.az</a></p>
          </div>
        </div>
      </section>

      <section className="bg-secondary text-white py-10 md:py-14">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3"><span className="metal-text">Biznesinizi böyütməyə hazırsınız?</span></h2>
          <p className="text-slate-300 mb-6">Səhifənizin linkini göndərin, pulsuz baxıb nə edə biləcəyimizi deyək.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={companyInfo.whatsapp} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-white to-slate-300 text-secondary px-6 py-3 font-bold">
              <MessageCircle size={20} aria-hidden="true" /> WhatsApp-da yazın
            </a>
            <Link to="/real-is-numuneleri" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 font-bold hover:bg-white/10">
              İşlərimizə baxın <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
