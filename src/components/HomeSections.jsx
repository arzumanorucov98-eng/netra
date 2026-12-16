import { Link } from 'react-router-dom';
import { ArrowRight, Search, Bot, Star, MapPin, Instagram } from 'lucide-react';
import { useData } from '../context/DataContext';
import { mapEmbedSrc, workingHours } from '../data/siteExtras';

// SEO və GEO xidmətinin qısa banneri
export const SeoGeoBanner = () => (
  <section aria-label="SEO və GEO xidməti" className="py-12 md:py-16 bg-white">
    <div className="container mx-auto px-4">
      <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-r from-secondary via-primary to-accent text-white p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10">
        <div className="flex gap-3 shrink-0" aria-hidden="true">
          <span className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center"><Search size={28} /></span>
          <span className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center"><Bot size={28} /></span>
        </div>
        <div className="flex-1">
          <h2 className="text-2xl md:text-3xl font-bold">Google-da və ChatGPT-də sizi tapsınlar</h2>
          <p className="mt-3 text-slate-200 md:text-lg">
            SEO ilə saytınızı Google axtarışında yuxarı qaldırırıq, GEO ilə isə ChatGPT, Gemini kimi süni intellekt köməkçiləri sizin biznesinizi tövsiyə etsin deyə saytı hazırlayırıq.
          </p>
        </div>
        <Link to="/xidmetlerimiz/seo-geo-xidmeti" className="shrink-0 inline-flex items-center gap-2 rounded-lg px-6 py-3.5 font-semibold text-secondary bg-white hover:bg-slate-100 transition-colors">
          Ətraflı <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </div>
  </section>
);

// Rəqəmlər: yalnız saytdakı real saylar (təcrübə ili, müştəri brendləri, iş nümunələri, xidmətlər)
export const StatsBlock = ({ clients, cases, services }) => {
  const items = [
    { value: '5 il', label: 'marketinq təcrübəsi' },
    clients > 0 && { value: `${clients}`, label: 'müştəri brendi' },
    cases > 0 && { value: `${cases}`, label: 'real iş nümunəsi', to: '/real-is-numuneleri' },
    services > 0 && { value: `${services}`, label: 'xidmət növü', to: '/xidmetlerimiz' },
  ].filter(Boolean);
  return (
    <section aria-label="Rəqəmlərlə Netra" className="py-12 bg-white border-y border-gray-100">
      <div className="container mx-auto px-4">
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto text-center">
          {items.map((it) => {
            const body = (
              <>
                <span className="block text-4xl md:text-5xl font-extrabold text-primary">{it.value}</span>
                <span className="block mt-2 text-gray-600">{it.label}</span>
              </>
            );
            return <li key={it.label}>{it.to ? <Link to={it.to} className="block hover:opacity-80">{body}</Link> : body}</li>;
          })}
        </ul>
      </div>
    </section>
  );
};

const TikTokIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.01.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v7.2c0 1.63-.4 3.32-1.35 4.67-1.13 1.58-2.92 2.62-4.88 2.87-1.95.25-4.01-.13-5.59-1.2-1.74-1.18-2.88-3.15-2.98-5.26-.09-2.14.86-4.29 2.52-5.55 1.65-1.25 3.86-1.63 5.86-1.02V13.8a4.414 4.414 0 00-3.32.48c-.96.6-1.57 1.67-1.58 2.8-.02 1.18.6 2.3 1.56 2.92.93.61 2.13.78 3.19.46 1.05-.32 1.88-1.14 2.19-2.2.14-.49.19-1 .18-1.5v-16.74z" />
  </svg>
);

// Sosial şəbəkələr bloku
export const SocialBlock = () => {
  const { companyInfo } = useData();
  const cards = [
    { href: companyInfo.instagram, name: 'Instagram', handle: '@netra.marketing', text: 'İşlərimiz, çəkilişlərdən kadrlar və marketinq məsləhətləri.', icon: <Instagram size={22} aria-hidden="true" />, cls: 'from-pink-500 via-fuchsia-500 to-orange-400' },
    { href: companyInfo.tiktok, name: 'TikTok', handle: '@netra.reqemsal.marketing', text: 'Qısa videolar: reels ideyaları, reklam və SMM sirləri.', icon: <TikTokIcon />, cls: 'from-gray-900 via-gray-800 to-gray-700' },
  ];
  return (
    <section aria-label="Sosial şəbəkələrimiz" className="py-16 md:py-20 bg-light">
      <div className="container mx-auto px-4 max-w-5xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-3">Bizi sosial şəbəkələrdə izləyin</h2>
        <p className="text-gray-600 mb-10">Necə işlədiyimizi hər gün paylaşırıq.</p>
        <div className="grid md:grid-cols-2 gap-6">
          {cards.map((c) => (
            <a key={c.name} href={c.href} target="_blank" rel="noopener noreferrer"
              className={`group rounded-2xl p-6 md:p-8 text-left text-white bg-gradient-to-br ${c.cls} shadow-lg hover:-translate-y-1 transition-transform`}>
              <span className="inline-flex items-center gap-2 font-semibold">{c.icon} {c.name}</span>
              <span className="block mt-4 text-2xl font-bold">{c.handle}</span>
              <span className="block mt-2 text-white/85">{c.text}</span>
              <span className="inline-flex items-center gap-1 mt-5 font-semibold underline underline-offset-4">İzləyin <ArrowRight size={16} aria-hidden="true" /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

// Ofis xəritəsi (lazy yüklənir)
export const MapEmbed = ({ className = '' }) => (
  <iframe title="Netra Marketing ofisi xəritədə: Ziya Bünyadov prospekti, Bakı" src={mapEmbedSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
    className={`w-full border-0 rounded-2xl ${className}`} allowFullScreen />
);

// Google rəyləri: saxta rəy/reytinq yoxdur, yalnız rəy yazmağa dəvət + xəritə
export const ReviewsBlock = () => {
  const { companyInfo } = useData();
  return (
    <section aria-label="Google rəyləri və ünvan" className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 max-w-6xl grid md:grid-cols-2 gap-10 items-center">
        <div>
          <div className="flex gap-1 text-amber-400 mb-4" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={26} fill="currentColor" />)}</div>
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Bizimlə işləmisiniz? Google-da fikrinizi yazın</h2>
          <p className="mt-4 text-gray-600 text-lg">Rəyiniz başqa biznes sahiblərinə seçim etməyə kömək edir, bizə isə işimizi daha yaxşı etməyə.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href={companyInfo.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 font-semibold text-white bg-primary hover:bg-secondary transition-colors">
              <Star size={18} aria-hidden="true" /> Google-da rəy yaz
            </a>
            <Link to="/elaqe" className="inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 font-semibold text-primary border border-primary/30 hover:border-primary transition-colors">
              Əlaqə səhifəsi
            </Link>
          </div>
          <p className="mt-6 flex items-start gap-2 text-gray-700"><MapPin size={20} className="text-pink-500 shrink-0 mt-0.5" aria-hidden="true" /> {companyInfo.address}. {workingHours}.</p>
        </div>
        <MapEmbed className="h-72 md:h-96 shadow-lg" />
      </div>
    </section>
  );
};
