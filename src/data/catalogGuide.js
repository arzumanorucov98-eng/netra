/**
 * /kataloq səhifəsinin izah mətni və FAQ-ı. Faktlar serviceSeo.js-dəki
 * "veb-saytlarin-hazirlanmasi" mətnindən götürülüb. Qiymətləri burada yazma —
 * onlar kataloq kartlarında Firestore-dan gəlir.
 * Məzmunu dəyişəndə pageDates['/kataloq'] tarixini yenilə.
 */

export const catalogTypes = [
  { name: 'Landing page', text: 'Bir xidmət və ya kampaniya üçün tək səhifəlik, reklama uyğun sayt.' },
  { name: 'Korporativ sayt', text: 'Şirkət, xidmətlər, haqqımızda və əlaqə səhifələri olan sayt.' },
  { name: 'E-ticarət saytı', text: 'Məhsul kataloqu, səbət və sifarişlə onlayn satış saytı.' },
  { name: 'Sahəyə xas saytlar', text: 'Restoran, klinika, təhsil mərkəzi, əmlak və tikinti şirkətləri üçün hazır quruluşlar.' },
];

export const catalogIncluded = [
  'Mobil telefon, planşet və kompüterə tam uyğunluq',
  'Sürətli açılma',
  'Əsas SEO quruluşu: başlıqlar, meta təsvirlər, sitemap',
  'WhatsApp və zəng düymələri, müraciət forması',
  'Domen və hostinq sizin adınıza olur, sayt sizin mülkünüzdür',
];

export const catalogFaq = [
  {
    question: 'Sayt sifarişi neçəyə başa gəlir?',
    answer: 'Qiymət saytın növündən asılıdır. Hər şablonun qiyməti bu kataloqda kartın üzərində göstərilib.',
  },
  {
    question: 'Domen və hostinq kimin adına olur?',
    answer: 'Sizin adınıza. Sayt və domen sizin mülkünüzdür, əməkdaşlıq bitsə də sizdə qalır.',
  },
  {
    question: 'Sayt mobil telefonda düzgün görünəcək?',
    answer: 'Bəli, bütün saytlar mobil telefon, planşet və kompüter üçün uyğun hazırlanır.',
  },
  {
    question: 'Sayt Google-da çıxacaq?',
    answer: 'Saytda əsas SEO quruluşu olur və Google-a təqdim edilir. Rəqabətli sorğularda yuxarı çıxmaq üçün isə ayrıca SEO işi lazımdır.',
  },
];
