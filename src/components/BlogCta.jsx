import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import CallbackForm from './CallbackForm';
import { waLink } from '../utils/wa';

// Bloq yazısının mövzusuna uyğun xidmət təklifi. Əvvəl slug/teqlərə baxılır (daha dəqiq), sonra kateqoriyaya.
const offers = {
  seo: { to: '/xidmetlerimiz/seo-geo-xidmeti', service: 'SEO və GEO xidməti', title: 'Saytınızı Google-da və ChatGPT-də önə çıxaraq', text: 'Saytınıza pulsuz baxıb nəyin sizi geri saxladığını deyək.' },
  tiktok: { to: '/xidmetlerimiz/tiktok-reklamlari', service: 'TikTok reklamı', title: 'TikTok-da müştəri gətirən video və reklam', text: 'Biznesinizə uyğun TikTok planını pulsuz konsultasiyada danışaq.' },
  youtube: { to: '/xidmetlerimiz/youtube-reklamlari', service: 'YouTube reklamı', title: 'YouTube reklamını sizin üçün quraq', text: 'Büdcənizə uyğun planı pulsuz konsultasiyada danışaq.' },
  google: { to: '/xidmetlerimiz/google-ads-reklamlari', service: 'Google Ads reklamı', title: 'Google-da axtaranlara ilk siz görünün', text: 'Sahənizdə hansı sözlərlə reklam verməyin sərfəli olduğunu pulsuz deyək.' },
  reklam: { to: '/xidmetlerimiz/instagram-ve-facebook-reklamlari', service: 'target reklam', title: 'Reklamı sizin üçün biz idarə edək', text: 'Instagram və Facebook target reklamı: aylıq 200 AZN (reklam büdcəsi ayrıca).' },
  sayt: { to: '/xidmetlerimiz/veb-saytlarin-hazirlanmasi', service: 'veb sayt', title: 'Satış gətirən sayt hazırlayaq', text: 'Hazır sayt nümunələrinə baxın və ya ehtiyacınızı yazın, qiymətini deyək.' },
  reels: { to: '/xidmetlerimiz/reels-ve-video-montaj', service: 'Reels çəkilişi və montajı', title: 'Reels videolarınızı biz çəkək və montaj edək', text: 'Montaj 40 AZN-dən. SMM paketlərində ayda 12 video var, paketlər aylıq 1 100 AZN-dən başlayır.' },
  smm: { to: '/smm-xidmeti', service: 'SMM xidməti', title: 'Sosial media səhifələrinizi biz idarə edək', text: 'Kontent, reklam və satış strategiyası bir yerdə. SMM paketləri aylıq 1 100 AZN-dən.' },
  default: { to: '/paketler', service: 'marketinq xidmətləri', title: 'Biznesiniz üçün işləyən marketinq sistemi quraq', text: 'Səhifənizə pulsuz baxaq və sizə uyğun paketi deyək.' },
};

export const offerForPost = (post) => {
  const hay = `${post.slug || ''} ${(post.tags || []).join(' ')}`.toLowerCase();
  if (/seo|geo|google-my-business|local/.test(hay)) return offers.seo;
  if (/tiktok/.test(hay)) return offers.tiktok;
  if (/youtube/.test(hay)) return offers.youtube;
  if (/google-ads|google ads/.test(hay)) return offers.google;
  if (/reels/.test(post.slug || '')) return offers.reels;
  const cat = (post.category || '').toLowerCase();
  if (cat.includes('reklam')) return offers.reklam;
  if (cat.includes('veb') || cat.includes('sayt')) return offers.sayt;
  if (cat.includes('smm')) return offers.smm;
  return offers.default;
};

const waText = (offer, post) => `Salam, "${post.title}" yazınızı oxudum. ${offer.service} barədə məlumat almaq istəyirəm.`;

// Yazının ortasında: qısa, mətni kəsməyən blok
export const BlogCtaInline = ({ post }) => {
  const offer = offerForPost(post);
  return (
    <aside data-cta="blog_inline" className="not-prose my-8 rounded-xl border border-blue-100 bg-blue-50 p-5 flex flex-col sm:flex-row sm:items-center gap-4">
      <div className="flex-1">
        <p className="font-bold text-primary">{offer.title}</p>
        <p className="text-sm text-gray-600 mt-1">{offer.text}</p>
      </div>
      <Link to={offer.to} className="shrink-0 inline-flex items-center gap-2 font-semibold text-primary underline underline-offset-4">
        Ətraflı <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </aside>
  );
};

// Yazının sonunda: əsas təklif, WhatsApp və zəng forması
export const BlogCtaEnd = ({ post }) => {
  const offer = offerForPost(post);
  return (
    <section aria-label="Bloq təklifi" data-cta="blog_end" className="mb-12 bg-primary text-white rounded-2xl p-6 md:p-8">
      <h2 className="text-2xl font-bold">{offer.title}</h2>
      <p className="text-slate-200 mt-2">{offer.text}</p>
      <div className="mt-5 flex flex-col sm:flex-row gap-3">
        <a href={waLink(waText(offer, post))} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 font-semibold text-secondary bg-gradient-to-b from-white via-slate-100 to-slate-300">
          <MessageCircle size={18} aria-hidden="true" /> WhatsApp-dan yazın
        </a>
        <Link to={offer.to} className="inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 font-semibold text-white border border-slate-300/50 hover:border-white">
          {offer.service.charAt(0).toUpperCase() + offer.service.slice(1)} haqqında <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-6 pt-6 border-t border-white/15">
        <CallbackForm topic={offer.service} location="blog_end_form" dark />
      </div>
    </section>
  );
};
