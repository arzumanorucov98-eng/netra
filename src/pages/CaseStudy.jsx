import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, ArrowRight, Check, Instagram } from 'lucide-react';
import { caseStudies, getCaseBySlug, caseImages, CASES_DATE } from '../data/caseStudies';

const SITE = 'https://netramarketing.az';

const CaseStudy = () => {
  const { slug } = useParams();
  const c = getCaseBySlug(slug);

  if (!c) {
    return (
      <div className="py-24 bg-light min-h-screen text-center">
        <Helmet defer={false}>
          <title>İş nümunəsi tapılmadı | Netra Marketing</title>
          <meta name="robots" content="noindex, follow" />
        </Helmet>
        <h1 className="text-3xl font-bold text-primary mb-4">İş nümunəsi tapılmadı</h1>
        <Link to="/real-is-numuneleri" className="text-primary font-semibold underline">Bütün iş nümunələrinə qayıt</Link>
      </div>
    );
  }

  const url = `${SITE}/real-is-numuneleri/${c.slug}`;
  const images = caseImages(c.slug);
  const others = caseStudies.filter((x) => x.slug !== c.slug).slice(0, 3);
  const pageTitle = `${c.title} | Netra Marketing`;

  return (
    <>
      <Helmet defer={false}>
        <title>{pageTitle}</title>
        <meta name="description" content={c.metaDescription} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={c.title} />
        <meta property="og:description" content={c.metaDescription} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={`${SITE}${images[0]}`} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: c.title,
          description: c.metaDescription,
          url,
          image: images.map((i) => `${SITE}${i}`),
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

      <section className="bg-gradient-to-b from-secondary to-primary text-white">
        <div className="container mx-auto px-4 py-14 md:py-20 max-w-4xl">
          <nav className="text-sm text-slate-300 mb-6" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white">Ana Səhifə</Link> <span className="mx-1">/</span>{' '}
            <Link to="/real-is-numuneleri" className="hover:text-white">Real iş nümunələri</Link> <span className="mx-1">/</span>{' '}
            <span>{c.name}</span>
          </nav>
          <div className="flex items-center gap-4 mb-5">
            {c.logo && <img src={c.logo} alt={`${c.name} loqosu`} width="56" height="56" className="w-14 h-14 rounded-full bg-white object-cover ring-2 ring-white/30" />}
            <span className="text-sm uppercase tracking-wider text-slate-300">{c.industry}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold leading-tight">{c.title}</h1>
          <div className="mt-5 flex flex-wrap gap-2">
            {c.services.map((s) => (
              <span key={s} className="text-xs md:text-sm border border-slate-300/40 rounded-full px-3 py-1 text-slate-200">{s}</span>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-light">
        <div className="container mx-auto px-4 max-w-5xl py-12 md:py-16">
          {/* Göstəricilər */}
          <div className={`grid ${c.metrics.length > 2 ? 'grid-cols-3' : 'grid-cols-2'} gap-2 md:gap-4 -mt-20 md:-mt-24 relative z-10`}>
            {c.metrics.map((m) => (
              <div key={m.label} className="bg-white rounded-xl border border-gray-100 shadow-md p-3 md:p-5 text-center">
                <div className="text-lg md:text-3xl font-extrabold text-secondary whitespace-nowrap">{m.value}</div>
                <div className="text-[11px] md:text-sm text-gray-500 mt-1 leading-snug">{m.label}</div>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-3 text-center">Instagram göstəriciləri, {CASES_DATE} tarixinə.</p>

          <div className="grid lg:grid-cols-[1fr_320px] gap-10 mt-12">
            <article className="space-y-10 text-gray-700 text-lg leading-relaxed">
              <section>
                <h2 className="text-2xl font-bold text-primary mb-3">Layihə haqqında</h2>
                <p>{c.about}</p>
              </section>
              <section>
                <h2 className="text-2xl font-bold text-primary mb-3">Əsas məsələ nə idi?</h2>
                <p>{c.challenge}</p>
              </section>
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">Netra Marketing olaraq nə etdik?</h2>
                <ul className="space-y-3">
                  {c.whatWeDid.map((w) => (
                    <li key={w} className="flex gap-3"><Check className="text-primary shrink-0 mt-1" size={20} />{w}</li>
                  ))}
                </ul>
              </section>
              <section>
                <h2 className="text-2xl font-bold text-primary mb-3">Nəticə</h2>
                <p>{c.resultText}</p>
              </section>
              <section>
                <h2 className="text-2xl font-bold text-primary mb-3">Yanaşmamız</h2>
                <p>Hər layihədə əvvəlcə müştərinin alıcısını və onun qərar verərkən verdiyi sualları müəyyən edirik: qiymət nə qədərdir, nəticə necə olacaq, bu şirkətə niyə etibar edim? Kontentin hər bir parçası bu suallardan birinə cavab verir. Qiyməti açıq göstərən postlar, işin prosesini göstərən videolar və vahid brend üslubu səhifəni sadəcə gözəl yox, müraciət gətirən alətə çevirir.</p>
              </section>
              {c.instagram && (
                <a href={`https://www.instagram.com/${c.instagram}/`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary font-semibold underline">
                  <Instagram size={18} /> @{c.instagram} səhifəsinə baxın
                </a>
              )}
            </article>

            <aside className="space-y-4">
              {images.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`${c.name} Instagram səhifəsi — ekran görüntüsü ${i + 1}`}
                  loading="lazy"
                  width="540"
                  height="1009"
                  className="w-full rounded-2xl border border-gray-200 shadow-sm bg-white"
                />
              ))}
            </aside>
          </div>

          {/* CTA */}
          <section className="mt-14 bg-primary text-white rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold">Biznesiniz üçün də belə səhifə istəyirsiniz?</h2>
            <p className="text-slate-200 mt-3 max-w-xl mx-auto">Səhifənizin linkini göndərin, pulsuz baxıb sizə uyğun planı deyək.</p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <a href="https://wa.me/994519784946?text=Salam%2C%20i%C5%9F%20n%C3%BCmun%C9%99l%C9%99rinizi%20g%C3%B6rd%C3%BCm%2C%20m%C9%99lumat%20almaq%20ist%C9%99yir%C9%99m" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-md px-8 py-4 font-semibold text-secondary bg-gradient-to-b from-white via-slate-100 to-slate-300">
                Pulsuz konsultasiya al <ArrowRight size={18} />
              </a>
              <Link to="/smm-xidmeti" className="inline-flex items-center justify-center rounded-md px-8 py-4 font-semibold border border-slate-300/50 hover:border-white">
                SMM paketləri
              </Link>
            </div>
          </section>

          {/* Digər işlər */}
          <section className="mt-14">
            <h2 className="text-2xl font-bold text-primary mb-6">Digər iş nümunələri</h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {others.map((o) => (
                <Link key={o.slug} to={`/real-is-numuneleri/${o.slug}`} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow">
                  <div className="text-xs uppercase tracking-wider text-slate-500">{o.industry}</div>
                  <div className="font-bold text-primary mt-1">{o.name}</div>
                  <div className="text-sm text-gray-600 mt-2">{o.metrics[0].value} {o.metrics[0].label}</div>
                </Link>
              ))}
            </div>
            <Link to="/real-is-numuneleri" className="mt-6 inline-flex items-center gap-2 text-primary font-semibold">
              <ArrowLeft size={16} /> Bütün iş nümunələri
            </Link>
          </section>
        </div>
      </div>
    </>
  );
};

export default CaseStudy;
