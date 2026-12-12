import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Check, MessageCircle, CalendarCheck, Clapperboard, Target, BarChart3, Palette, Smartphone } from 'lucide-react';
import { packagesData as staticPackages } from '../data/content';
import { getPackages } from '../firebase/api';
import { pageDates, formatAzDate } from '../data/pageDates';
import ParticleNetwork from '../components/ParticleNetwork';

const SITE = 'https://netramarketing.az';
const URL = `${SITE}/smm-xidmeti`;
const WA = 'https://wa.me/994519784946?text=Salam%2C%20SMM%20xidm%C9%99ti%20bar%C9%99d%C9%99%20m%C9%99lumat%20almaq%20ist%C9%99yir%C9%99m';
const TITLE = 'SMM Xidməti Bakıda: Aylıq Paketlər və Qiymətlər | Netra';
const DESCRIPTION = 'Bakıda SMM xidməti: Instagram, TikTok və Facebook idarəçiliyi, video çəkiliş, Reels, dizayn və target reklam. Aylıq paketlər 650 AZN-dən.';

const included = [
  { icon: CalendarCheck, title: 'Kontent planı', text: 'Hər ay biznesinizin məqsədinə uyğun aylıq kontent planı: hansı gün nə paylaşılacaq, hansı mesaj veriləcək.' },
  { icon: Clapperboard, title: 'Video çəkiliş və Reels', text: 'Həftəlik video çəkiliş, Reels və TikTok üçün montaj, altyazı və musiqi. Paketə görə ayda 10–30 video.' },
  { icon: Palette, title: 'Post və story dizaynı', text: 'Brend üslubunuzda post, karusel və story dizaynları. Səhifə vahid və peşəkar görünür.' },
  { icon: Target, title: 'Target reklam', text: 'Instagram və Facebook-da hədəf auditoriyaya reklam: mesaj, müraciət və satış kampaniyaları.' },
  { icon: Smartphone, title: 'Hesabların idarə olunması', text: 'Instagram, TikTok və Facebook hesablarının gündəlik idarəsi, paylaşımlar və profil optimallaşdırması.' },
  { icon: BarChart3, title: 'Aylıq hesabat', text: 'Ay sonunda nə edildi, reklamdan neçə müraciət gəldi, hansı kontent işlədi — aydın hesabat.' },
];

const steps = [
  { t: 'Pulsuz konsultasiya', d: 'Biznesinizi, hədəf müştərinizi və indiyə qədər nə etdiyinizi öyrənirik. Sizə uyğun paketi birlikdə seçirik.' },
  { t: 'Səhifənin analizi', d: 'Mövcud səhifələrinizə və rəqiblərinizə baxırıq: nə işləyir, nə çatışmır, hansı problem müştərini qaçırır.' },
  { t: 'Strategiya və kontent planı', d: 'Mesajınız, kontent rubrikaları və ilk ayın planı hazırlanır, sizinlə razılaşdırılır.' },
  { t: 'Çəkiliş və hazırlıq', d: 'Video çəkilişlər aparılır, Reels montaj olunur, postlar dizayn edilir.' },
  { t: 'Paylaşım və reklam', d: 'Kontent plan üzrə paylaşılır, target reklam işə salınır və gündəlik izlənir.' },
  { t: 'Hesabat və təkmilləşdirmə', d: 'Ay sonunda nəticələri təhlil edir, növbəti ayın planını nəticəyə görə düzəldirik.' },
];

const faq = [
  { q: 'SMM xidməti nədir?', a: 'SMM (sosial media marketinqi) biznesinizin Instagram, TikTok və Facebook kimi platformalarda idarə olunmasıdır: kontent planı, video və dizayn hazırlığı, paylaşımlar, target reklam və nəticələrin təhlili. Məqsəd səhifəni aktiv saxlamaq yox, ondan müştəri və satış əldə etməkdir.' },
  { q: 'Bakıda SMM xidmətinin qiyməti nə qədərdir?', a: 'Netra Marketing-də aylıq SMM paketləri: Start 650 AZN, Standart 850 AZN, Premium 950 AZN, VIP 1350 AZN. Yalnız reklamın idarə olunması (Target) aylıq 200 AZN, səhifələrin sıfırdan qurulması (Brend Quruculuğu Paketi) isə birdəfəlik 200 AZN-dir.' },
  { q: 'Reklam büdcəsi paketə daxildir?', a: 'Xeyr. Paketə reklamın qurulması və idarə olunması daxildir. Meta-ya ödənilən reklam büdcəsi ayrıca olur və birbaşa sizin kartınızdan ödənilir; məbləği biznesinizin hədəfinə görə birlikdə müəyyən edirik.' },
  { q: 'Hansı paketi seçməliyəm?', a: 'Sosial mediada yeni başlayırsınızsa, Start paketi kifayətdir. Daha çox video və dizayn lazımdırsa, Standart və ya Premium. Rəqabətli sahədə maksimum aktivlik istəyirsinizsə, VIP. Pulsuz konsultasiyada biznesinizə baxıb ən uyğun paketi tövsiyə edirik.' },
  { q: 'Video çəkilişlər harada olur?', a: 'Adətən sizin məkanınızda: mağaza, ofis, klinika, restoran və ya istehsal sahəsində. Çəkiliş tezliyi paketə görə həftədə 1–4 dəfədir.' },
  { q: 'Nəticə nə vaxt görünür?', a: 'Target reklamdan ilk mesaj və müraciətlər adətən reklam başlayandan qısa müddət sonra gəlir. Səhifənin orqanik böyüməsi və brendin tanınması isə mütəmadi işlə bir neçə ay ərzində formalaşır.' },
  { q: 'Müqavilə neçə aylıqdır?', a: 'Əməkdaşlıq aylıq əsasda aparılır. Sosial mediada nəticənin formalaşması vaxt tələb etdiyi üçün ən azı 3 ay birlikdə işləməyi tövsiyə edirik.' },
  { q: 'Agentlik, yoxsa öz SMM menecerim?', a: 'Öz menecer adətən bir nəfərdir və video çəkiliş, montaj, dizayn və reklamı eyni səviyyədə edə bilmir. Agentlikdə bu işləri ayrı-ayrı mütəxəssislər görür və aylıq xərc çox vaxt bir əməkdaşın maaşı ilə müqayisə ediləndə sərfəli olur.' },
];

const SmmService = () => {
  const [packages, setPackages] = useState(staticPackages);

  useEffect(() => {
    getPackages()
      .then((data) => data?.length && setPackages([...data].sort((a, b) => (a.order || 0) - (b.order || 0))))
      .catch(() => {});
  }, []);

  const monthly = packages.filter((p) => /Paket/i.test(p.name) && /Ay/i.test(p.price || ''));
  const priceNum = (p) => parseInt(String(p?.price || '').replace(/\D/g, ''), 10) || Infinity;
  const start = [...monthly].sort((x, y) => priceNum(x) - priceNum(y))[0];
  const startPrice = start ? priceNum(start) : null;

  return (
    <>
      <Helmet defer={false}>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={URL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={URL} />
        <meta property="og:image" content={`${SITE}/logo.jpg`} />
        <meta property="og:locale" content="az_AZ" />
        <meta property="og:site_name" content="Netra Marketing" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'SMM xidməti',
          serviceType: 'Sosial media marketinqi (SMM)',
          url: URL,
          description: DESCRIPTION,
          areaServed: { '@type': 'City', name: 'Bakı' },
          provider: { '@id': `${SITE}/#organization`, '@type': 'MarketingAgency', name: 'Netra Marketing', url: SITE, telephone: '+994519784946' },
          offers: monthly.map((p) => ({
            '@type': 'Offer',
            name: p.name,
            price: String(p.price).replace(/[^\d]/g, ''),
            priceCurrency: 'AZN',
          })),
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${URL}#webpage`,
          url: URL,
          name: TITLE,
          inLanguage: 'az',
          isPartOf: { '@id': `${SITE}/#website` },
          publisher: { '@id': `${SITE}/#organization` },
          dateModified: pageDates['/smm-xidmeti'],
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Ana Səhifə', item: SITE },
            { '@type': 'ListItem', position: 2, name: 'SMM xidməti', item: URL },
          ],
        })}</script>
      </Helmet>

      {/* Başlıq */}
      <section className="relative overflow-hidden bg-secondary text-white">
        <ParticleNetwork />
        <div className="relative z-10 container mx-auto px-4 max-w-6xl py-10 md:py-16">
          <nav className="text-sm text-slate-400 mb-6 md:mb-8" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white">Ana Səhifə</Link> <span className="mx-1">/</span> <span>SMM xidməti</span>
          </nav>
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-14 items-center">
            <div>
              <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.22em] text-slate-300">SMM agentliyi · Bakı</p>
              <h1 className="mt-3 font-extrabold leading-[1.05]">
                <span className="metal-text block text-4xl md:text-6xl">SMM xidməti Bakıda</span>
                <span className="metal-text-soft block mt-2 text-xl md:text-3xl font-bold">aylıq paketlər və qiymətlər</span>
              </h1>
              <p className="mt-5 text-base md:text-lg text-slate-200 leading-relaxed max-w-xl">
                Instagram, TikTok və Facebook səhifələrinizi biz idarə edirik — siz isə gələn mesaj və sifarişlərlə məşğul olursunuz.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2 text-sm">
                {['Kontent planı', 'Video çəkiliş', 'Reels', 'Dizayn', 'Target reklam'].map((t) => (
                  <li key={t} className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-slate-100">{t}</li>
                ))}
              </ul>
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <a href={WA} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-white to-slate-300 text-secondary px-7 py-3.5 font-bold shadow-lg hover:from-slate-100">
                  <MessageCircle size={20} aria-hidden="true" /> Pulsuz konsultasiya
                </a>
                <a href="#paketler" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-7 py-3.5 font-bold hover:bg-white/10">
                  Paketlərə bax <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>
            </div>

            {start && (
              <div className="relative mx-auto w-full max-w-md">
                <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-white/25 via-white/5 to-transparent blur-sm" aria-hidden="true" />
                <div className="relative rounded-[1.75rem] border border-white/25 bg-white/[0.07] backdrop-blur-md p-6 md:p-7 shadow-2xl">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-300">Başlanğıc paketi</p>
                      <p className="mt-1 text-xl font-bold text-white">{start.name}</p>
                    </div>
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-slate-100">Aylıq</span>
                  </div>
                  <p className="mt-4 flex items-baseline gap-2">
                    <span className="metal-text text-5xl font-extrabold">{startPrice}</span>
                    <span className="text-slate-300 font-semibold">AZN / ay</span>
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {(start.features || []).slice(0, 6).map((f) => (
                      <li key={f} className="flex gap-3 text-sm text-slate-100">
                        <Check size={18} className="mt-0.5 shrink-0 text-emerald-300" aria-hidden="true" />
                        <span>{f.trim()}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="#paketler" className="mt-6 flex items-center justify-between rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold hover:bg-white/10">
                    <span>Daha geniş paketlər — {monthly.length - 1} variant</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                  <p className="mt-3 text-xs text-slate-400">Reklam büdcəsi ayrıca ödənilir.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="bg-light">
        <div className="container mx-auto px-4 max-w-5xl py-14 md:py-20 space-y-16 md:space-y-24 text-gray-700">

          {/* SMM nədir */}
          <section className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-5">SMM xidməti nədir və biznesinizə nə verir?</h2>
            <div className="space-y-4 text-lg leading-relaxed">
              <p>SMM (Social Media Marketing — sosial media marketinqi) biznesinizin sosial şəbəkələrdə planlı şəkildə idarə olunmasıdır. Bu, təkcə gözəl postlar paylaşmaq deyil: kimə satdığınızı müəyyən etmək, o insanların diqqətini çəkən kontent hazırlamaq, reklamla onlara çatmaq və gələn mesajları satışa çevirmək üçün sistem qurmaqdır.</p>
              <p>Azərbaycanda alıcıların böyük hissəsi məhsul və xidmət seçərkən əvvəlcə Instagram və TikTok-a baxır: səhifənin görünüşü, videolar, rəylər və qiymət haqqında məlumat. Səhifə nizamsızdırsa, son paylaşım aylar əvvəl olubsa və ya suallara cavab verilmirsə, müştəri sizə yazmadan rəqibinizə keçir.</p>
              <p>Netra Marketing olaraq Bakıda fəaliyyət göstərən mağaza, klinika, təhsil mərkəzi, restoran, tikinti və xidmət şirkətləri üçün bu sistemi qururuq. Kontenti biz hazırlayırıq, reklamı biz idarə edirik — siz isə gələn müraciətlərə cavab verirsiniz.</p>
            </div>
          </section>

          {/* Nə daxildir */}
          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-8 text-center">SMM xidmətinə nə daxildir?</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {included.map(({ icon: Icon, title, text }) => (
                <div key={title} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                  <Icon className="text-primary mb-3" size={28} strokeWidth={1.6} />
                  <h3 className="text-lg font-bold text-primary mb-2">{title}</h3>
                  <p className="text-gray-600">{text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Paketlər */}
          <section id="paketler" className="scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3 text-center">SMM paketləri və qiymətləri</h2>
            <p className="text-center text-gray-600 max-w-2xl mx-auto mb-8">Bütün aylıq paketlərə Instagram, TikTok və Facebook səhifələrinin idarə olunması və target reklam xidməti daxildir. Reklam büdcəsi ayrıca ödənilir.</p>
            <p className="text-center text-sm text-gray-500 -mt-5 mb-8">Qiymətlər son dəfə yeniləndi: <time dateTime={pageDates['/smm-xidmeti']}>{formatAzDate(pageDates['/smm-xidmeti'])}</time></p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {monthly.map((p) => (
                <div key={p.name} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col">
                  <h3 className="text-lg font-bold text-primary">{p.name}</h3>
                  <div className="text-2xl font-extrabold text-secondary mt-2 mb-1">{p.price}</div>
                  {p.description && <p className="text-sm text-gray-500 mb-4">{p.description}</p>}
                  <ul className="space-y-2 text-sm flex-1">
                    {(p.features || []).map((f) => (
                      <li key={f} className="flex gap-2"><Check size={16} className="text-primary shrink-0 mt-0.5" />{f}</li>
                    ))}
                  </ul>
                  <a href={WA} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex justify-center rounded-md bg-primary text-white font-semibold px-4 py-3 hover:bg-secondary transition-colors">
                    Bu paketi seç
                  </a>
                </div>
              ))}
            </div>
            <p className="text-center text-gray-600 mt-6">
              Yalnız reklam lazımdırsa — <Link to="/xidmetlerimiz/instagram-ve-facebook-reklamlari" className="text-primary font-semibold underline">Target reklam, aylıq 200 AZN</Link>. Səhifələr hələ yoxdursa — <Link to="/paketler" className="text-primary font-semibold underline">Brend Quruculuğu Paketi, 200 AZN</Link>.
            </p>
          </section>

          {/* Hansı paket */}
          <section className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-5">Hansı SMM paketi sizə uyğundur?</h2>
            <div className="space-y-4 text-lg leading-relaxed">
              <p><strong>Start paketi</strong> sosial mediada mütəmadi fəaliyyətə yeni başlayan bizneslər üçündür: həftədə bir video çəkiliş, ayda 10 Reels və 10 story ilə səhifə canlanır, target reklam ilk müraciətləri gətirir.</p>
              <p><strong>Standart paket</strong> artıq aktiv olan, amma daha çox kontent və vizual keyfiyyət istəyən bizneslər üçündür. Həftədə 2 post dizaynı, ayda 15 Reels və AI video əlavə olunur.</p>
              <p><strong>Premium paket</strong> geniş auditoriyaya çatmaq istəyənlər üçündür: həftədə 3 çəkiliş, ayda 20 video və 20 story ilə brend hər gün görünür.</p>
              <p><strong>VIP paket</strong> rəqabətin yüksək olduğu sahələr və maksimum aktivlik üçündür: həftədə 4 çəkiliş, ayda 30 video, 30 story və 4 AI video.</p>
              <p>Hansı paketin uyğun olduğuna əmin deyilsinizsə, <a href={WA} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold underline">bizə yazın</a> — səhifənizə baxıb pulsuz tövsiyə verək.</p>
            </div>
          </section>

          {/* Proses */}
          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-8 text-center">SMM xidməti necə işləyir?</h2>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {steps.map(({ t, d }, i) => (
                <li key={t} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                  <div className="text-sm font-bold text-slate-400 mb-1">{String(i + 1).padStart(2, '0')}</div>
                  <h3 className="text-lg font-bold text-primary mb-2">{t}</h3>
                  <p className="text-gray-600">{d}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Platformalar */}
          <section className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-5">Hansı platformalarla işləyirik?</h2>
            <div className="space-y-4 text-lg leading-relaxed">
              <h3 className="text-xl font-bold text-primary">Instagram</h3>
              <p>Azərbaycanda biznes üçün əsas platforma. Reels ilə yeni auditoriyaya çatır, postlar və story ilə etibar qurur, Direct mesajlarda satışı bağlayırıq. Target reklamın böyük hissəsi də Instagram-da işləyir.</p>
              <h3 className="text-xl font-bold text-primary">TikTok</h3>
              <p>Qısa videolarla ən sürətli böyümə imkanı verən platforma. Doğru formatda çəkilmiş video reklam büdcəsi olmadan da geniş auditoriyaya çata bilir. Ətraflı: <Link to="/xidmetlerimiz/tiktok-reklamlari" className="text-primary font-semibold underline">TikTok reklamları</Link>.</p>
              <h3 className="text-xl font-bold text-primary">Facebook</h3>
              <p>Orta və yuxarı yaş auditoriyası, eləcə də reklam idarəsi üçün vacibdir. Instagram reklamları Meta Business üzərindən Facebook ilə birlikdə idarə olunur.</p>
            </div>
          </section>

          {/* Sahələr */}
          <section className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-5">Sahələrə görə SMM: hər biznesə fərqli yanaşma</h2>
            <div className="space-y-4 text-lg leading-relaxed">
              <p>Eyni strategiya hər biznesdə işləmir. Mebel mağazasının müştərisi ilə diş klinikasının müştərisi fərqli səbəblərlə qərar verir, ona görə kontent və reklam da fərqli qurulur.</p>
              <h3 className="text-xl font-bold text-primary">Mağazalar və e-ticarət</h3>
              <p>Məhsulun yaxından göstərildiyi videolar, qiymət və çatdırılma haqqında aydın məlumat, kampaniya postları və birbaşa satışa yönəlmiş target reklam. Burada əsas məqsəd Direct-ə gələn "qiymət?" sualını sifarişə çevirməkdir.</p>
              <h3 className="text-xl font-bold text-primary">Klinikalar və gözəllik mərkəzləri</h3>
              <p>Etibar əsasdır: həkimin və ya mütəxəssisin kamerada danışdığı ekspert videoları, prosedurların izahı, real müştəri təcrübəsi və qəbula yazılmağı asanlaşdıran reklamlar.</p>
              <h3 className="text-xl font-bold text-primary">Təhsil mərkəzləri və kurslar</h3>
              <p>Müəllimlərin və nəticələrin göstərilməsi, faydalı məlumat videoları, qeydiyyat dövrlərinə uyğun reklam kampaniyaları və müraciət formaları.</p>
              <h3 className="text-xl font-bold text-primary">Restoran və kafelər</h3>
              <p>İştah açan video çəkilişlər, məkanın atmosferi, yeni menyu və tədbirlər, yaxınlıqdakı insanlara göstərilən yerli reklamlar.</p>
              <h3 className="text-xl font-bold text-primary">Tikinti, təmir və xidmət şirkətləri</h3>
              <p>Görülmüş işlərin "əvvəl və sonra" nümunələri, prosesin videoları, komandanın təqdimatı və zəng/müraciət gətirən reklamlar.</p>
            </div>
          </section>

          {/* Səhvlər */}
          <section className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-5">SMM-də ən çox edilən 5 səhv</h2>
            <ol className="space-y-4 text-lg leading-relaxed list-decimal pl-6">
              <li><strong>Plansız paylaşım.</strong> "Bu gün nə paylaşaq?" sualı ilə işləyən səhifə qarışıq görünür və müştəriyə aydın mesaj vermir.</li>
              <li><strong>Yalnız məhsul şəkilləri.</strong> İnsanlar insanlardan alır. Komanda, proses və müştəri təcrübəsi göstərilməyəndə etibar yaranmır.</li>
              <li><strong>Reklamsız gözləmək.</strong> Bu gün yalnız orqanik paylaşımla yeni auditoriyaya çatmaq çətindir; düzgün qurulmuş target reklam prosesi sürətləndirir.</li>
              <li><strong>Mesajlara gec cavab.</strong> Reklamdan gələn müraciətə saatlarla cavab verilməyəndə müştəri rəqibə yazır. Satış Direct-də bağlanır.</li>
              <li><strong>Nəticəni ölçməmək.</strong> Hansı kontentin və reklamın müraciət gətirdiyi bilinməyəndə büdcə boşa xərclənir.</li>
            </ol>
          </section>

          {/* Ölçmə */}
          <section className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-5">SMM nəticəsini necə ölçürük?</h2>
            <div className="space-y-4 text-lg leading-relaxed">
              <p>İzləyici sayı tək başına göstərici deyil. Biz nəticəni biznesiniz üçün vacib olan rəqəmlərlə ölçürük:</p>
              <ul className="space-y-2 list-disc pl-6">
                <li><strong>Müraciət sayı:</strong> Direct mesajları, zənglər, WhatsApp yazışmaları və formalar.</li>
                <li><strong>Bir müraciətin qiyməti:</strong> reklam büdcəsinin gələn müraciətlərə bölünməsi.</li>
                <li><strong>Erişim və baxışlar:</strong> kontentin neçə yeni insana çatdığı.</li>
                <li><strong>Qarşılıqlı əlaqə:</strong> saxlanılma, paylaşım və şərhlər — kontentin həqiqətən maraqlı olub-olmadığı.</li>
              </ul>
              <p>Bu göstəricilər aylıq hesabatda toplanır və növbəti ayın planı onlara əsasən düzəldilir.</p>
            </div>
          </section>

          {/* Agentlik vs freelancer */}
          <section className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-5">Niyə SMM agentliyi?</h2>
            <div className="space-y-4 text-lg leading-relaxed">
              <p>Sosial mediada nəticə üçün bir neçə fərqli bacarıq lazımdır: strategiya, video çəkiliş, montaj, dizayn, mətn yazmaq və reklam idarəsi. Bir nəfərin bunların hamısını eyni səviyyədə etməsi çətindir. Agentlikdə hər işi öz mütəxəssisi görür.</p>
              <p>Müxtəlif sahələrdə nə etdiyimizə <Link to="/real-is-numuneleri" className="text-primary font-semibold underline">real iş nümunələrimizdə</Link> baxa bilərsiniz.</p>
              <p>Öz SMM menecerinizi işə götürəndə maaşdan əlavə avadanlıq, proqramlar və reklam təcrübəsi məsələsi yaranır. Agentlik isə bunları artıq hazır sistem kimi təqdim edir. Netra Marketing 5 illik təcrübə ilə bu sistemi müxtəlif sahələrdəki bizneslər üçün qurur.</p>
            </div>
          </section>

          {/* Əlaqəli xidmətlər */}
          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6 text-center">Əlaqəli xidmətlər</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                ['Instagram və Facebook reklamı', '/xidmetlerimiz/instagram-ve-facebook-reklamlari'],
                ['Video çəkiliş', '/xidmetlerimiz/professional-video-cekilis'],
                ['Reels və video montaj', '/xidmetlerimiz/reels-ve-video-montaj'],
                ['Post dizaynları', '/xidmetlerimiz/post-dizaynlari'],
                ['AI video', '/xidmetlerimiz/ai-suni-intellekt-video-hazirlanmasi'],
                ['Brend inkişafı', '/xidmetlerimiz/brend-inkisafi'],
                ['SEO və GEO', '/xidmetlerimiz/seo-geo-xidmeti'],
                ['Veb sayt hazırlanması', '/xidmetlerimiz/veb-saytlarin-hazirlanmasi'],
              ].map(([t, to]) => (
                <Link key={to} to={to} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 font-semibold text-primary hover:shadow-md transition-shadow flex items-center justify-between">
                  {t} <ArrowRight size={16} />
                </Link>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">SMM xidməti haqqında tez-tez verilən suallar</h2>
            <div className="space-y-3">
              {faq.map(({ q, a }) => (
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

          {/* CTA */}
          <section className="bg-primary text-white rounded-2xl p-8 md:p-12 text-center">
            <MessageCircle className="mx-auto mb-4 text-slate-200" size={36} strokeWidth={1.5} />
            <h2 className="text-2xl md:text-3xl font-bold">Səhifənizə pulsuz baxaq</h2>
            <p className="text-slate-200 mt-3 max-w-xl mx-auto">Instagram və ya TikTok səhifənizin linkini göndərin — nəyin işlədiyini, nəyin müştəri itirdiyini və hansı paketin uyğun olduğunu deyək.</p>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-md px-8 py-4 font-semibold text-secondary bg-gradient-to-b from-white via-slate-100 to-slate-300">
              WhatsApp-dan yazın <ArrowRight size={18} />
            </a>
          </section>
        </div>
      </div>
    </>
  );
};

export default SmmService;
