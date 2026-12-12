/**
 * Beyinix-ə bənzər bölmələr üçün Netra-nın öz məlumatları.
 * Burada yalnız saytda artıq olan faktlar var (content.js, SEOHead.jsx schema). Uydurma rəqəm yazma.
 */

// Səsli salamlama (Google AI Studio, Gemini TTS). Fayl yoxdursa, səs düyməsi gizlənir.
export const greetingAudio = {
  src: '/audio/netra-salam.mp3',
  text: 'Salam! Netra Marketinqə xoş gəlmisiniz. Biznesiniz üçün hazır SMM paketlərimiz var. Paketlərə baxın, sualınız olsa, WhatsApp-dan bizə yazın, sizə kömək edək.',
};

// İş saatları: SEOHead.jsx schema-sı ilə eyni saxla
export const workingHours = 'Bazar ertəsi – Şənbə, 09:00–18:00';
export const contactEmail = 'info@netramarketing.az';

// Ofis xəritəsi (Google Biznes Profili: Qara Qarayev 81)
export const mapEmbedSrc = 'https://maps.google.com/maps?q=Netra%20Marketing%2C%20Qara%20Qarayev%2081%2C%20Bak%C4%B1&z=16&output=embed';

// "Probleminizi yazın" formasındakı hazır seçimlər
export const problemChips = [
  'Satışlar azdır',
  'Reklama pul gedir, müraciət gəlmir',
  'Səhifə böyümür',
  'Brendimi az adam tanıyır',
  'Saytdan müştəri gəlmir',
  'Başqa',
];

// Paketlər səhifəsi: iş necə başlayır
export const processSteps = [
  { title: 'Pulsuz konsultasiya', text: 'WhatsApp-dan və ya zənglə biznesinizi, hədəfinizi və büdcənizi dinləyirik.' },
  { title: 'Səhifə və rəqib analizi', text: 'Instagram, TikTok səhifənizə və rəqiblərinizə baxır, nəyin işləmədiyini göstəririk.' },
  { title: 'Plan və paket', text: 'Sizə uyğun paketi və ya öz yığdığınız xidmətləri, aylıq kontent planını razılaşdırırıq.' },
  { title: 'Çəkiliş, kontent və reklam', text: 'Video çəkir, reels, story və dizaynları hazırlayır, target reklamı qururuq.' },
  { title: 'Aylıq hesabat', text: 'Hər ay nəticələri göstərir, işləyəni gücləndirir, işləməyəni dəyişirik.' },
];

// "Öz paketini yarat": qiymətlər content.js-dəki xidmət qiymətlərindən götürülüb.
// Qiymət dəyişəndə həm content.js-i, həm bunu yenilə.
export const builderItems = [
  { id: 'meta', name: 'Instagram və Facebook reklamlarının idarəsi', price: 200, unit: 'ay', monthly: true, max: 1 },
  { id: 'tiktok', name: 'TikTok reklamlarının idarəsi', price: 150, unit: 'ay', monthly: true, max: 1 },
  { id: 'google', name: 'Google Ads reklamlarının idarəsi', price: 200, unit: 'ay', monthly: true, max: 1 },
  { id: 'youtube', name: 'YouTube reklamlarının idarəsi', price: 200, unit: 'ay', monthly: true, max: 1 },
  { id: 'video', name: 'Professional video çəkiliş', price: 50, unit: 'saat', max: 40 },
  { id: 'montaj', name: 'Reels montajı (sadə)', price: 40, unit: 'video', max: 60 },
  { id: 'montaj2', name: 'Reels montajı (qəliz)', price: 80, unit: 'video', max: 60 },
  { id: 'post', name: 'Post dizaynı (sadə)', price: 15, unit: 'dizayn', max: 60 },
  { id: 'post2', name: 'Post dizaynı (qəliz)', price: 30, unit: 'dizayn', max: 60 },
  { id: 'ai', name: 'AI video (sadə)', price: 40, unit: 'video', max: 30 },
  { id: 'ai2', name: 'AI video (qəliz)', price: 80, unit: 'video', max: 30 },
  { id: 'brand', name: 'Brend inkişafı (loqo, vizual kimlik)', price: 100, unit: 'birdəfəlik', max: 1 },
];

// Əlavə FAQ (yalnız saytda olan faktlar)
export const extraFaq = [
  { q: 'Ofisiniz harada yerləşir və iş saatlarınız necədir?', a: 'Ofisimiz Bakıda, Nizami rayonu, Qara Qarayev 81 ünvanındadır. Bazar ertəsindən şənbəyə qədər 09:00–18:00 arası işləyirik. Gəlməzdən əvvəl WhatsApp-dan yazmağınız tövsiyə olunur.' },
  { q: 'Reklam büdcəsi paket qiymətinə daxildir?', a: 'Xeyr. Paket və target xidmətinin qiyməti bizim işimizin haqqıdır. Reklam büdcəsi ayrıca ödənilir və birbaşa reklam platformasına (Meta, TikTok, Google) gedir.' },
  { q: 'Paket götürmədən yalnız bir xidmət sifariş etmək olar?', a: 'Bəli. Məsələn, video çəkiliş saatı 50 AZN, sadə reels montajı 40 AZN, sadə post dizaynı 15 AZN-dir. Paketlər səhifəsindəki "Öz paketini yarat" bölməsində lazım olanları seçib cəmi görə bilərsiniz.' },
  { q: 'Pulsuz konsultasiya necə alınır?', a: 'WhatsApp-dan yazın və ya saytdakı "Sizə zəng edək" formasına adınızı və nömrənizi yazın. Səhifənizə baxıb sizə uyğun yol və paket təklif edirik, bunun üçün ödəniş yoxdur.' },
  { q: 'Problemimi necə izah edim, haradan başlayım?', a: 'Saytdakı "Probleminizi yazın" formasında hazır variantlardan birini seçin və ya öz sözlərinizlə yazın. Müraciətiniz WhatsApp-a gəlir və biz sizə yazırıq.' },
];
