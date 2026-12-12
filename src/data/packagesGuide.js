/**
 * /paketler səhifəsinin izah mətni və FAQ-ı.
 * Qiymət və ya paket tərkibi dəyişəndə: bu faylı da yenilə (CLAUDE.md-dəki siyahıya bax)
 * və pageDates['/paketler'] tarixini dəyiş.
 */

export const packagesIntro =
  'Netra Marketing-in SMM paketləri aylıqdır: Start 650 AZN, Standart 850 AZN, Premium 950 AZN, VIP 1350 AZN. ' +
  'Hər paketə video çəkiliş, reels və story hazırlanması, target reklamın qurulması və TikTok, Instagram, Facebook hesablarının idarəsi daxildir. ' +
  'Reklam büdcəsi paketin qiymətinə daxil deyil, ayrıca ödənilir.';

// Müqayisə cədvəli: yalnız content.js-dəki paket tərkibindən götürülüb
export const packagesComparison = {
  columns: ['Start', 'Standart', 'Premium', 'VIP'],
  rows: [
    { label: 'Aylıq qiymət', values: ['650 AZN', '850 AZN', '950 AZN', '1350 AZN'] },
    { label: 'Video çəkiliş', values: ['Həftədə 1 dəfə', 'Həftədə 1 dəfə', 'Həftədə 3 dəfə', 'Həftədə 4 dəfə'] },
    { label: 'Reels / video', values: ['10', '15', '20', '30'] },
    { label: 'Story', values: ['10', '15', '20', '30'] },
    { label: 'Post dizaynı', values: ['—', 'Həftədə 2', 'Həftədə 3', 'Həftədə 4'] },
    { label: 'AI video', values: ['—', '1', '2', '4'] },
    { label: 'Target reklamın qurulması', values: ['Var', 'Var', 'Var', 'Var'] },
  ],
};

export const packagesWhoFor = [
  {
    name: 'Start (650 AZN/ay)',
    text: 'Sosial şəbəkədə yeni başlayan və ya ayda 10 reels, 10 story ilə müntəzəm görünmək istəyən kiçik bizneslər üçün.',
  },
  {
    name: 'Standart (850 AZN/ay)',
    text: 'Videoya əlavə olaraq həftədə 2 post dizaynı və 1 AI video istəyən, səhifəsini daha dolğun göstərmək istəyən bizneslər üçün.',
  },
  {
    name: 'Premium (950 AZN/ay)',
    text: 'Həftədə 3 çəkilişlə daha çox video məzmun istəyən, satışını sosial şəbəkədən aktiv şəkildə aparan bizneslər üçün.',
  },
  {
    name: 'VIP (1350 AZN/ay)',
    text: 'Hər həftə 4 çəkiliş, ayda 30 video və 30 story ilə ən sıx məzmun planı istəyən bizneslər üçün.',
  },
  {
    name: 'Target (200 AZN/ay) və Brend Quruculuğu (200 AZN)',
    text: 'Yalnız reklamın idarə olunmasını istəyirsinizsə Target xidməti, Instagram və Facebook səhifələrini sıfırdan qurmaq (bio, highlight dizaynı, vizual üslub) lazımdırsa Brend Quruculuğu paketi ayrıca seçilə bilər.',
  },
];

export const packagesFaq = [
  {
    question: 'SMM paketlərinin qiyməti nə qədərdir?',
    answer:
      'Start 650 AZN, Standart 850 AZN, Premium 950 AZN, VIP 1350 AZN-dir, hamısı aylıq. Target reklamın idarə olunması ayrıca 200 AZN/ay, Brend Quruculuğu paketi 200 AZN-dir.',
  },
  {
    question: 'Reklam büdcəsi paketin qiymətinə daxildirmi?',
    answer:
      'Xeyr. Paket target reklamın qurulmasını və idarəsini əhatə edir, reklam büdcəsini isə müştəri ayrıca ödəyir.',
  },
  {
    question: 'Hansı sosial şəbəkələr idarə olunur?',
    answer: 'SMM paketlərində TikTok, Instagram və Facebook hesablarının idarəsi var.',
  },
  {
    question: 'Paketlər arasında əsas fərq nədir?',
    answer:
      'Fərq çəkilişlərin sayındadır (həftədə 1-dən 4-ə qədər), aylıq reels və story sayındadır (10-dan 30-a qədər), post dizaynı və AI video sayındadır. Start paketində post dizaynı və AI video yoxdur.',
  },
  {
    question: 'Paket seçmək üçün necə əlaqə saxlaya bilərəm?',
    answer:
      'Paketin üzərinə klikləyib müraciət göndərə və ya +994 51 978 49 46 nömrəsinə WhatsApp ilə yaza bilərsiniz.',
  },
];
