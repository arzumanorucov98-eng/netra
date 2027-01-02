/**
 * Hər səhifə üçün SEO konfiqurasiyası — Axtarış niyyətinə uyğun optimallaşdırılmışdır
 * Hər title 50-60, hər description 140-160 simvol həddindədir
 */

const SITE_URL = 'https://netramarketing.az';
const SITE_NAME = 'Netra Marketing';
const DEFAULT_IMAGE = `${SITE_URL}/logo.jpg`;

export const seoConfig = {
  '/': {
    title: 'Reklam və SMM Agentliyi Bakıda | Netra Marketing',
    description: 'Netra Marketing Bakıda reklam və SMM agentliyidir: sosial media idarəçiliyi, Instagram və TikTok reklamı, Google Ads, video çəkiliş, sayt və SEO.',
    keywords: 'reklam agentliyi Bakı, SMM agentliyi Bakı, sosial media idarəçiliyi, Instagram reklam Azərbaycan, rəqəmsal marketinq agentliyi, veb sayt hazırlanması Bakı, SMM xidməti, marketinq agentliyi Azərbaycan, Netra Marketing',
    ogType: 'website',
    robots: 'index, follow',
    schema: 'home',
  },
  '/haqqimizda': {
    title: 'Haqqımızda: 5 İllik Marketinq Agentliyi | Netra Marketing',
    description: 'Netra Marketing — Azərbaycanda 5 illik təcrübəyə malik rəqəmsal marketinq agentliyidir. SMM, reklam, veb sayt və brend inkişafı ilə bizneslərinizi böyüdürük.',
    keywords: 'Netra Marketing haqqında, marketinq agentliyi Bakı, rəqəmsal marketinq komandası, SMM mütəxəssisləri Azərbaycan, peşəkar marketinq agentliyi',
    ogType: 'website',
    robots: 'index, follow',
    schema: 'about',
  },
  '/xidmetlerimiz': {
    title: 'Marketinq Xidmətləri Bakıda: SMM, Reklam, SEO | Netra Marketing',
    description: 'Sosial media idarəçiliyi, Instagram reklamı, Google Ads, TikTok marketinqi, video çəkiliş, SEO və veb sayt hazırlanması. Pulsuz konsultasiya alın.',
    keywords: 'SMM xidməti Bakı, Instagram reklam xidməti, Google Ads Azərbaycan, TikTok marketinq, video çəkiliş xidməti, veb sayt hazırlanması, SEO xidməti Bakı',
    ogType: 'website',
    robots: 'index, follow',
    schema: 'services',
  },
  '/paketler': {
    title: 'SMM Paketləri və Qiymətləri Bakıda | Netra Marketing',
    description: 'SMM paketləri: Görün 1 100 AZN/ay, Seçil 1 790 AZN/ay, Parla 2 490 AZN/ay, Ulduz 3 290 AZN/ay. 3 və 6 aylıq planda endirim. Pulsuz məsləhət.',
    keywords: 'SMM qiymət Azərbaycan, marketinq paketi qiymət, aylıq SMM paketi, sosial media idarəçilik qiyməti, Instagram idarəçilik paket, SMM şirkəti Bakı',
    ogType: 'website',
    robots: 'index, follow',
    schema: 'packages',
  },
  '/kataloq': {
    title: 'Veb Sayt Sifarişi: Nümunələr və Qiymətlər | Netra Marketing',
    description: 'Netra Marketing tərəfindən hazırlanmış veb sayt nümunələri. Korporativ sayt, e-ticarət, landing page. Saytınızı sifariş etmək üçün kataloqa baxın.',
    keywords: 'veb sayt sifarişi Bakı, sayt hazırlanması nümunə, korporativ sayt dizayn, e-ticarət saytı Azərbaycan, landing page hazırlanması, veb dizayner Bakı',
    ogType: 'website',
    robots: 'index, follow',
    schema: 'catalog',
  },
  '/blog': {
    title: 'Marketinq Blogu: SMM, Reklam, SEO Məqalələri | Netra Marketing',
    description: 'SMM, Instagram reklamları, Google Ads, SEO və rəqəmsal marketinq haqqında peşəkar məqalələr. Azərbaycan biznesləri üçün praktiki marketinq tövsiyələri.',
    keywords: 'marketinq blog Azərbaycan, SMM məqalələr, sosial media tövsiyələri, rəqəmsal marketinq blogu, Instagram reklam bələdçi, SEO öyrən',
    ogType: 'website',
    robots: 'index, follow',
    schema: 'blog',
  },
  '/elaqe': {
    title: 'Əlaqə: Netra Marketing, Bakı, Ziya Bünyadov prospekti',
    description: 'Netra Marketing ilə əlaqə: +994 51 978 49 46 (WhatsApp), Ziya Bünyadov prospekti, Bakı, AZ1118. İş saatları B.e.–Şənbə 09:00–18:00. Probleminizi yazın.',
    keywords: 'Netra Marketing əlaqə, marketinq agentliyi Bakı ünvan, SMM agentliyi telefon, Netra Marketing WhatsApp',
    ogType: 'website',
    robots: 'index, follow',
    breadcrumb: 'Əlaqə',
  },
  '/faq': {
    title: 'Tez-tez Verilən Suallar: SMM, Reklam, Paketlər | Netra',
    description: 'SMM xidməti, target reklam, paket qiymətləri, reklam büdcəsi, iş saatları və Netra Marketing ilə işləmək haqqında ən çox verilən suallar və cavablar.',
    keywords: 'SMM sualları, SMM paket qiyməti, reklam büdcəsi, Netra Marketing FAQ, marketinq agentliyi suallar',
    ogType: 'website',
    robots: 'index, follow',
    breadcrumb: 'FAQ',
  },
  '/mexfilik-siyaseti': {
    title: 'Məxfilik Siyasəti | Netra Marketing',
    description: 'netramarketing.az saytında formalardan gələn məlumatların necə toplandığı, saxlandığı və istifadə olunduğu, kukilər və analitika haqqında məlumat.',
    ogType: 'website',
    robots: 'index, follow',
    breadcrumb: 'Məxfilik siyasəti',
  },
  '/vakansiyalar': {
    title: 'Vakansiyalar: SMM, Video, Dizayn İşi Bakıda | Netra',
    description: 'Netra Marketing-də işləmək istəyirsiniz? SMM menecer, videoqraf, montajçı, dizayner və target mütəxəssisi kimi müraciət edin, CV-nizi WhatsApp-a göndərin.',
    keywords: 'SMM vakansiya Bakı, videoqraf vakansiya, montajçı iş, qrafik dizayner vakansiya, marketinq agentliyi iş elanı',
    ogType: 'website',
    robots: 'index, follow',
    breadcrumb: 'Vakansiyalar',
  },
  '/oz-paketini-yarat': {
    title: 'Öz Paketini Yarat: SMM Xidmətlərini Seç, Qiyməti Gör | Netra',
    description: 'Video çəkiliş (2 saat, montaj daxil) 70 AZN, brend sima 70 AZN, montaj 50 AZN, reklam idarəsi və dizayn. Xidmətləri seçin, qiyməti dərhal görün.',
    keywords: 'öz paketini yarat, SMM xidmət qiyməti, video çəkiliş qiyməti Bakı, montaj qiyməti, reklam idarəsi qiymət',
    ogType: 'website',
    robots: 'index, follow',
    breadcrumb: 'Öz paketini yarat',
  },
  '/model-ol': {
    title: 'Model Ol: Reklam Çəkilişlərinə Müraciət | Netra Marketing',
    description: 'Reklam videoları və reels çəkilişlərində iştirak etmək istəyirsiniz? 18 yaşdan yuxarı namizədlər formanı doldurub şəkillərini WhatsApp-a göndərə bilər.',
    keywords: 'model ol Bakı, reklam çəkilişi model, reels model, kasting Bakı, video çəkiliş model müraciət',
    ogType: 'website',
    robots: 'index, follow',
    breadcrumb: 'Model ol',
  },
};

export { SITE_URL, SITE_NAME, DEFAULT_IMAGE };
