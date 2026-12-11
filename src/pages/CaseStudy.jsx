import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Instagram } from 'lucide-react';
import { caseStudies, getCaseBySlug, caseImages, CASES_DATE } from '../data/caseStudies';
import ParticleNetwork from '../components/ParticleNetwork';
import { CaseCard } from '../components/CaseCarousel';

const SITE = 'https://netramarketing.az';
const WA = 'https://wa.me/994519784946?text=Salam%2C%20i%C5%9F%20n%C3%BCmun%C9%99l%C9%99rinizi%20g%C3%B6rd%C3%BCm%2C%20m%C9%99lumat%20almaq%20ist%C9%99yir%C9%99m';

/** İki tonlu başlıq: birinci söz(lər) ağ, qalanı gümüşü */
const TwoTone = ({ a, b, className = '' }) => (
  <h2 className={`font-extrabold leading-tight ${className}`}>
    <span className="text-white">{a} </span>
    <span className="metal-text">{b}</span>
  </h2>
);

const CaseStudy = () => {
  const { slug } = useParams();
  const c = getCaseBySlug(slug);

  if (!c) {
    return (
      <div className="py-24 bg-secondary min-h-screen text-center text-white">
        <Helmet defer={false}>
          <title>İş nümunəsi tapılmadı | Netra Marketing</title>
          <meta name="robots" content="noindex, follow" />
        </Helmet>
        <h1 className="text-3xl font-bold mb-4">İş nümunəsi tapılmadı</h1>
        <Link to="/real-is-numuneleri" className="underline">Bütün iş nümunələrinə qayıt</Link>
      </div>
    );
  }

  const url = `${SITE}/real-is-numuneleri/${c.slug}`;
  const card = `/is-numuneleri/${c.slug}-card.jpg`;
  const shots = caseImages(c.slug).slice(1);
  const others = caseStudies.filter((x) => x.slug !== c.slug).slice(0, 3);
  const [titleA, ...titleRest] = c.title.split(':');
  const titleB = titleRest.join(':').trim();

  return (
    <>
      <Helmet defer={false}>
        <title>{`${c.title} | Netra Marketing`}</title>
        <meta name="description" content={c.metaDescription} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={c.title} />
        <meta property="og:description" content={c.metaDescription} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={`${SITE}${card}`} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: c.title,
          description: c.metaDescription,
          url,
          image: [`${SITE}${card}`, ...caseImages(c.slug).map((i) => `${SITE}${i}`)],
          inLanguage: 'az',
          about: { '@type': 'Organization', name: c.name },
          author: { '@type': 'Organization', name: 'Netra Marketing', url: SITE },
          publisher: { '@id': `${SITE}/#organization`, '@type': 'Organization', name: 'Netra Marketing' },
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Ana Səhifə', item: SITE },
            { '@type': 'ListItem', position: 2, name: 'Real iş nümunələri', item: `${SITE}/real-is-numuneleri` },
            { '@type': 'ListItem', position: 3, name: c.name, item: url },
          ],
        })}</script>
      </Helmet>

      <div className="relative bg-secondary text-slate-300 overflow-hidden">
        <ParticleNetwork />
        <div className="relative z-10 container mx-auto px-4 pt-12 md:pt-16 pb-16 md:pb-24">
          <article className="max-w-4xl mx-auto rounded-3xl border border-slate-400/25 bg-[#0b1640]/85 backdrop-blur p-6 md:p-12 shadow-2xl">
            <p className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-slate-300">Case study · {c.industry}</p>
            <h1 className="mt-4 text-3xl md:text-5xl font-extrabold leading-tight">
              <span className="text-white">{titleA}:</span> <span className="metal-text">{titleB}</span>
            </h1>

            <img
              src={card}
              alt={`${c.name} Instagram səhifəsi — Netra Marketing işi`}
              width="720"
              height="800"
              className="mt-8 w-full max-w-md rounded-2xl border border-slate-400/25"
            />

            {/* Məlumat cədvəli */}
            <dl className="mt-8 rounded-2xl border border-slate-400/25 overflow-hidden divide-y divide-slate-400/20 text-sm md:text-base">
              {[
                ['Müştəri', c.name],
                ['Fəaliyyət sahəsi', c.industry],
                ['Agentlik', <Link key="a" to="/" className="text-white underline underline-offset-4">Netra Marketing</Link>],
                ['Layihə', c.services.join(', ')],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[120px_1fr] md:grid-cols-[220px_1fr] gap-4 px-4 md:px-5 py-3.5 bg-white/[0.02]">
                  <dt className="font-semibold text-white">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>

            {/* Göstəricilər */}
            <div className={`mt-6 grid ${c.metrics.length > 2 ? 'grid-cols-3' : 'grid-cols-2'} gap-2 md:gap-4`}>
              {c.metrics.map((m) => (
                <div key={m.label} className="rounded-xl border border-slate-400/25 bg-white/[0.03] p-3 md:p-5 text-center">
                  <div className="metal-text text-lg md:text-3xl font-extrabold whitespace-nowrap">{m.value}</div>
                  <div className="text-[11px] md:text-sm text-slate-400 mt-1 leading-snug">{m.label}</div>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-2">Instagram göstəriciləri, {CASES_DATE} tarixinə.</p>

            <div className="mt-10 space-y-10 text-base md:text-lg leading-relaxed">
              <section>
                <TwoTone a="Layihə" b="haqqında" className="text-3xl md:text-4xl mb-4" />
                <p>{c.about}</p>
              </section>
              <section>
                <TwoTone a="Məqsədimiz" b="nə idi?" className="text-3xl md:text-4xl mb-4" />
                <p>{c.challenge}</p>
              </section>
              <section>
                <TwoTone a="Netra olaraq" b="nə etdik?" className="text-3xl md:text-4xl mb-5" />
                <ol className="space-y-5">
                  {c.whatWeDid.map((w, i) => (
                    <li key={w}>
                      <span className="block text-lg md:text-xl font-bold text-slate-200 mb-1">{i + 1}.</span>
                      {w}
                    </li>
                  ))}
                </ol>
              </section>

              {shots.length > 0 && (
                <div className={`grid ${shots.length > 1 ? 'grid-cols-2' : 'grid-cols-1 max-w-xs'} gap-3 md:gap-4`}>
                  {shots.map((s, i) => (
                    <img key={s} src={s} alt={`${c.name} Instagram paylaşımları — ${i + 1}`} width="540" height="1009" loading="lazy" className="w-full rounded-xl border border-slate-400/25" />
                  ))}
                </div>
              )}

              <section>
                <TwoTone a="Layihənin" b="nəticəsi" className="text-3xl md:text-4xl mb-4" />
                <p>{c.resultText}</p>
              </section>
              <section>
                <TwoTone a="Netra" b="yanaşması" className="text-3xl md:text-4xl mb-4" />
                <p>Hər layihə müştərinin alıcısını anlamaqla başlayır: o, qərar verərkən hansı sualları verir — qiymət nə qədərdir, nəticə necə olacaq, bu şirkətə niyə etibar edim? {c.name} layihəsində də kontent, dizayn və reklamı ayrı-ayrı işlər kimi yox, bu suallara cavab verən bir sistem kimi qurduq. Eyni yanaşmanı sizin biznesiniz üçün də tətbiq edə bilərik.</p>
              </section>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 font-semibold text-secondary bg-gradient-to-b from-white via-slate-100 to-slate-300">
                WhatsApp ilə yazın <ArrowRight size={18} />
              </a>
              <Link to="/smm-xidmeti" className="inline-flex items-center justify-center rounded-full px-8 py-4 font-semibold text-white border border-slate-300/50 hover:border-white">
                SMM paketləri
              </Link>
            </div>
            <p className="mt-6 text-sm">
              <Link to="/real-is-numuneleri" className="text-white underline underline-offset-4">Bütün real iş nümunələri</Link>
              {c.instagram && (
                <>
                  {' · '}
                  <a href={`https://www.instagram.com/${c.instagram}/`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-white underline underline-offset-4">
                    <Instagram size={14} /> @{c.instagram}
                  </a>
                </>
              )}
            </p>
          </article>

          <section className="max-w-6xl mx-auto mt-16">
            <h2 className="text-center text-2xl md:text-3xl font-extrabold"><span className="metal-text">Digər iş nümunələri</span></h2>
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {others.map((o) => <CaseCard key={o.slug} c={o} />)}
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default CaseStudy;
