/**
 * /xidmetlerimiz səhifəsinin izah mətni, məqsədə görə seçim bələdçisi və FAQ-ı.
 * Faktlar content.js, faq.js, siteExtras.js və CLAUDE.md-dəki qiymətlərdən götürülüb.
 * Məzmunu dəyişəndə pageDates['/xidmetlerimiz'] tarixini yenilə.
 */

export const servicesIntro =
  'Netra Marketing Bakıda bizneslər üçün sosial media idarəçiliyi (SMM), Instagram, Facebook, TikTok, Google və YouTube reklamları, video çəkiliş, reels montajı, post dizaynı, AI video, brend inkişafı, veb sayt hazırlanması və SEO xidmətləri göstərir. Xidmətləri ayrıca götürmək və ya bir paketdə birləşdirmək olar.';

// Məqsədə görə seçim: hər qrup xidmət səhifələrinə link verir (slug-lar content.js / serviceSeo.js ilə eynidir)
export const servicesByGoal = [
  {
    goal: 'Instagram və TikTok səhifəniz canlı və peşəkar görünsün',
    text: 'Aylıq kontent planı, çəkiliş, reels və dizaynlarla səhifənizi biz idarə edirik.',
    slugs: ['sosial-media-idareciliyi', 'reels-ve-video-montaj', 'post-dizaynlari', 'professional-video-cekilis'],
  },
  {
    goal: 'Tez müştəri və müraciət gəlsin',
    text: 'Hədəf auditoriyaya reklam qurur, büdcəni izləyir və müraciət gətirməyən reklamı dəyişirik.',
    slugs: ['instagram-ve-facebook-reklamlari', 'tiktok-reklamlari', 'google-ads-reklamlari', 'youtube-reklamlari'],
  },
  {
    goal: 'Google-da və ChatGPT kimi AI cavablarında görünəsiniz',
    text: 'Saytınızı axtarış sistemləri və AI köməkçiləri üçün hazırlayır, ya da sıfırdan sayt qururuq.',
    slugs: ['seo-geo-xidmeti', 'veb-saytlarin-hazirlanmasi'],
  },
  {
    goal: 'Brendiniz yaddaqalan olsun',
    text: 'Loqo, rəng və vizual kimlik, həmçinin süni intellektlə qısa reklam videoları hazırlayırıq.',
    slugs: ['brend-inkisafi', 'ai-suni-intellekt-video-hazirlanmasi'],
  },
];

export const servicesFaq = [
  {
    question: 'Xidmətləri ayrıca götürmək olar, yoxsa yalnız paket?',
    answer: 'Hər iki yol var. Hər xidməti ayrıca sifariş edə, hazır SMM paketlərindən birini seçə və ya Paketlər səhifəsində öz paketinizi yığa bilərsiniz.',
  },
  {
    question: 'Reklam idarəsi neçəyə başa gəlir?',
    answer: 'Instagram və Facebook reklamlarının idarəsi aylıq 200 AZN-dir. Reklam büdcəsi bu məbləğə daxil deyil, onu ayrıca özünüz müəyyən edirsiniz.',
  },
  {
    question: 'SMM paketləri neçəyədir?',
    answer: 'SMM paketləri aylıq 1 100 AZN-dən başlayır, 3 və 6 aylıq planda endirim olur. Paketlərin tərkibi və qiymətləri Paketlər səhifəsində müqayisə ilə göstərilib.',
  },
  {
    question: 'Hansı xidmətdən başlamaq lazım olduğunu bilmirəm. Nə edim?',
    answer: 'Pulsuz konsultasiya üçün WhatsApp-dan yazın. Səhifənizə və rəqiblərinizə baxıb, hədəfinizə və büdcənizə uyğun xidməti təklif edirik.',
  },
  {
    question: 'Harada yerləşirsiniz?',
    answer: 'Ofisimiz Bakıda, Ziya Bünyadov prospektində yerləşir (AZ1118).',
  },
];
