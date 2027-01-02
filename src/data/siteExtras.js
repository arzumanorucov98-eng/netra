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

// Ofis xəritəsi: Ziya Bünyadov prospekti (bina nömrəsi yoxdur, xəritə prospekti göstərir)
export const mapEmbedSrc = 'https://maps.google.com/maps?q=Ziya%20B%C3%BCnyadov%20prospekti%2C%20Bak%C4%B1%2C%20AZ1118&z=15&output=embed';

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
  // step: + basanda say bu qədər artır (saat 2-dən başlayır, 2-2 artır); price = hər step-in qiyməti
  { id: 'video', name: 'Video çəkiliş (montaj daxil)', price: 70, unit: 'saat', step: 2, max: 40 },
  { id: 'brendsima', name: 'Brend sima: kamera önündə danışan xanım', price: 70, unit: 'saat', step: 2, max: 40 },
  { id: 'ozvideo', name: 'Öz videonu göndər, montajını biz edək', price: 50, unit: 'video', max: 60 },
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
  { q: 'Ofisiniz harada yerləşir və iş saatlarınız necədir?', a: 'Ofisimiz Bakıda, Ziya Bünyadov prospektində yerləşir (AZ1118). Bazar ertəsindən şənbəyə qədər 09:00–18:00 arası işləyirik. Gəlməzdən əvvəl WhatsApp-dan yazmağınız tövsiyə olunur.' },
  { q: 'Reklam büdcəsi paket qiymətinə daxildir?', a: 'Xeyr. Paket və target xidmətinin qiyməti bizim işimizin haqqıdır. Reklam büdcəsi ayrıca ödənilir və birbaşa reklam platformasına (Meta, TikTok, Google) gedir.' },
  { q: 'Paket götürmədən yalnız bir xidmət sifariş etmək olar?', a: 'Bəli. Məsələn, 2 saatlıq video çəkiliş montajla birlikdə 70 AZN, öz videonuzun montajı 50 AZN, sadə post dizaynı 15 AZN-dir. "Öz paketini yarat" səhifəsində (/oz-paketini-yarat) lazım olanları seçib cəmi görə bilərsiniz.' },
  { q: 'Pulsuz konsultasiya necə alınır?', a: 'WhatsApp-dan yazın və ya saytdakı "Sizə zəng edək" formasına adınızı və nömrənizi yazın. Səhifənizə baxıb sizə uyğun yol və paket təklif edirik, bunun üçün ödəniş yoxdur.' },
  { q: 'Problemimi necə izah edim, haradan başlayım?', a: 'Saytdakı "Probleminizi yazın" formasında hazır variantlardan birini seçin və ya öz sözlərinizlə yazın. Müraciətiniz WhatsApp-a gəlir və biz sizə yazırıq.' },
];
